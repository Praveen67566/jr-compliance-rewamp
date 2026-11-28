# LibreTranslate setup on Windows Server

Prepared: 28 November 2026.

This guide describes the server setup for automatic JR Compliance website
translation. Creating this document has not installed software, changed the
website, configured networking, or tested your Windows Server.

The agreed approach is to maintain English content in Strapi, generate and cache
translations automatically, and keep the existing website URLs. There will be no
`/de/` or `/es/` public routes. This provides translated content for visitors;
independently indexed multilingual pages are outside this approach.

## 1. Confirm where the website actually runs

You described LibreTranslate and JR Compliance running on the same Windows
Server. The repository's [production runbook](../prod.md) and
[PM2 configuration](../ecosystem.config.js) describe a Linux/VPS deployment.
Check the actual host before following installation commands:

- If Windows Server hosts the Next.js process directly, follow this guide.
- If Next.js already runs in a Linux VM on that Windows host, assess whether
  LibreTranslate can run in that VM instead of creating another one.
- If Next.js is on a separate machine, it needs a reachable private network,
  VPN or authenticated tunnel. A private address on this Windows host alone is
  not reachable from an unrelated VPS.

Run these inventory commands in administrator PowerShell on Windows Server:

```powershell
Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, TotalVisibleMemorySize, FreePhysicalMemory
Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors
Get-WindowsFeature Hyper-V
Get-VMSwitch -ErrorAction SilentlyContinue
Get-NetNat
Get-NetIPAddress -AddressFamily IPv4
```

The operating-system memory values above are in KB. Record the Windows Server
version, current peak website/CMS usage, spare memory, free disk space and whether
hardware virtualization is available. A hosted Windows VM also needs the provider
to support and enable nested virtualization.

## 2. What to install

The default path in this guide is:

```text
Windows Server hosting JR Compliance
  Next.js server
      |
      | internal HTTP request
      v
  Ubuntu Server VM -> Docker Engine -> LibreTranslate
```

| Component | Purpose |
| --- | --- |
| Hyper-V | Runs an Ubuntu VM on Windows Server. |
| Ubuntu Server 24.04 LTS | Provides the Linux runtime for LibreTranslate. |
| Docker Engine and Compose plugin, inside Ubuntu | Runs and supervises the translation container. |
| Private virtual network | Lets Next.js reach the VM without exposing the API publicly. |
| Persistent Docker volumes | Retain downloaded models and API-key data. |

Use Docker Engine inside Linux. Docker Desktop is not supported on Windows
Server. WSL2 is an alternative on supported versions, but this guide uses a VM
with an explicit startup and network configuration.

For a small pilot, a starting **test allocation**, not an official minimum or a
production sizing guarantee, is 2 virtual CPUs, 4 GB fixed RAM and a 30 GB virtual
disk. Allocate this only if the host has sufficient spare capacity after allowing
for Windows, Next.js, Strapi and peak workloads. Measure before expanding the
number of languages. A GPU is not required for this CPU-based pilot.

## 3. Prepare Hyper-V and an internal network

Enabling Hyper-V can require a host restart, affecting the website on the same
server. Have the server administrator arrange a maintenance window, console
access and a current backup before changing the host. Do not perform this through
an unplanned restart of the live website server.

If the Hyper-V role is missing and the host supports it:

```powershell
Install-WindowsFeature -Name Hyper-V -IncludeManagementTools
```

Restart only in the arranged maintenance window, then verify the role. An existing
Hyper-V installation does not need to be reinstalled.

### Example internal network

The following addresses are examples. Check existing routes, VPNs, Docker/WSL
networks and `Get-NetNat` first; use a different approved subnet if they overlap.
WinNAT has limitations on multiple NAT networks. If a NAT or matching switch
already exists, have the administrator reuse or adapt it. Do not delete an
existing NAT or change the website's physical network adapter to follow this
example.

| Endpoint | Example address |
| --- | --- |
| Internal subnet | `172.28.240.0/24` |
| Windows host / VM gateway | `172.28.240.1` |
| Ubuntu translation VM | `172.28.240.2` |
| LibreTranslate API | `http://172.28.240.2:5000` |

For a host with no conflicting switch, subnet or NAT, administrator PowerShell:

```powershell
$translationSwitchName = "JR-Translation-Internal"
New-VMSwitch -Name $translationSwitchName -SwitchType Internal
New-NetIPAddress -InterfaceAlias "vEthernet ($translationSwitchName)" -IPAddress 172.28.240.1 -PrefixLength 24
New-NetNat -Name "JR-Translation-NAT" -InternalIPInterfaceAddressPrefix "172.28.240.0/24"
```

This adds an internal adapter; it does not require a public IP or router port
forwarding. NAT provides outbound Internet access through the Windows host for
Ubuntu updates, container downloads and model downloads, subject to your network's
outbound policies.

## 4. Create the Ubuntu VM

In Hyper-V Manager, create a Generation 2 VM named `JR-LibreTranslate`:

1. Assign the pilot resources only after the capacity check in section 2.
2. Connect its network adapter to `JR-Translation-Internal`.
3. Attach an official [Ubuntu Server 24.04 LTS ISO](https://releases.ubuntu.com/24.04/).
4. Install Ubuntu Server with a dedicated administrator account.
5. Configure its network manually: address `172.28.240.2/24`, gateway
   `172.28.240.1`, and your organization's working DNS resolver. WinNAT does not
   supply VM DHCP or DNS automatically; do not assume the gateway is a DNS server.
6. Use the Hyper-V console for initial administration. Leave the VM on the
   internal network; do not add a public/external adapter for this setup.
7. Configure Hyper-V automatic startup for this VM, with a short startup delay,
   and graceful guest shutdown. Verify both during the planned restart test.

In Ubuntu, verify the address and outbound connectivity:

```bash
ip -4 address
ip route
getent hosts download.docker.com
sudo apt-get update
```

If these fail, fix the internal IP, gateway, DNS or outbound firewall/proxy
configuration before continuing. A public IP is unnecessary, but initial
installation requires access to software repositories and model downloads unless
your administrator supplies approved offline artifacts.

## 5. Install Docker Engine inside Ubuntu

Follow Docker's [official Ubuntu installation instructions](https://docs.docker.com/engine/install/ubuntu/)
for Docker Engine and the Compose plugin. Perform this in the translation VM,
not by changing a container installation already used by the live website.

Then verify:

```bash
sudo systemctl enable --now docker
sudo docker version
sudo docker compose version
```

Docker-published ports can bypass UFW rules. This guide therefore uses an isolated
internal network, a specific private bind address and API-key enforcement. If you
later add a VM network adapter or change the topology, reassess Docker-aware
firewall rules instead of assuming UFW alone restricts the published port.

## 6. Configure a limited LibreTranslate pilot

Run the following in Ubuntu. Server configuration lives outside this repository:

```bash
sudo mkdir -p /opt/jr-libretranslate
sudo docker pull libretranslate/libretranslate:latest
sudo docker image inspect --format 'LT_IMAGE={{index .RepoDigests 0}}' libretranslate/libretranslate:latest | sudo tee /opt/jr-libretranslate/.env
sudoedit /opt/jr-libretranslate/compose.yaml
```

The pull selects a candidate official image. Recording its digest in `.env` pins
the exact image for the pilot; record and retest a new digest deliberately when
upgrading. Do not rely on a moving `latest` tag for unattended production updates.

Put this in `compose.yaml`. Replace the bind address if your administrator chose
another subnet. Spanish is only an example first language; replace `es` if another
language was selected.

```yaml
services:
  libretranslate:
    image: ${LT_IMAGE:?Set the official image digest in .env}
    restart: unless-stopped
    ports:
      - "172.28.240.2:5000:5000"
    environment:
      LT_HOST: "0.0.0.0"
      LT_PORT: "5000"
      LT_LOAD_ONLY: "en,es"
      LT_THREADS: "1"
      LT_API_KEYS: "true"
      LT_API_KEYS_DB_PATH: "/app/db/api_keys.db"
      LT_REQ_LIMIT: "0"
      LT_CHAR_LIMIT: "3000"
      LT_BATCH_LIMIT: "10"
      LT_DISABLE_WEB_UI: "true"
      LT_DISABLE_FILES_TRANSLATION: "true"
    volumes:
      - translation-models:/home/libretranslate/.local
      - translation-state:/app/db
    cpus: 1.0
    mem_limit: 3g
    logging:
      driver: json-file
      options:
        max-size: "10m"
        max-file: "3"

volumes:
  translation-models:
  translation-state:
```

These are bounded pilot settings, not measured resource requirements. The official
container currently uses `LT_THREADS` as its Gunicorn worker count. Start with one
worker to limit parallel work. If the container runs out of memory, stop the pilot
and assess capacity; do not automatically increase limits on the shared website
host. Cached results reduce translation CPU work but do not eliminate model RAM.

Start the service:

```bash
cd /opt/jr-libretranslate
sudo docker compose config --quiet
sudo docker compose up -d
sudo docker compose logs --tail 80 libretranslate
```

First startup downloads the selected language models and can take time. Allow it
to finish; do not repeatedly recreate the container while it initializes. Once
running, generate a key in a private administrator session:

```bash
sudo docker compose exec -T libretranslate ./venv/bin/ltmanage keys --api-keys-db-path /app/db/api_keys.db add 30 --char-limit 3000
```

This issues a pilot key with a 30-request-per-minute quota and a 3,000-character
limit. Store it securely; the command prints the key once. Do not paste it into
chat, source files or screenshots. `LT_REQ_LIMIT=0` with API keys enabled rejects
unkeyed translation requests. Confirm that behavior below.

Keep `/app/db` backed up securely because it contains the API-key database.
Persist model downloads as well. The later website translation cache is separate
from these two volumes and has not been implemented by this setup.

## 7. Verify access from the actual Next.js runtime

If Next.js runs directly on Windows, use PowerShell on that host:

```powershell
$translationBaseUrl = "http://172.28.240.2:5000"
Test-NetConnection -ComputerName 172.28.240.2 -Port 5000
Invoke-RestMethod -Uri "$translationBaseUrl/health" -TimeoutSec 15
Invoke-RestMethod -Uri "$translationBaseUrl/languages" -TimeoutSec 30
```

Confirm that English and the selected target language are available. A health
response by itself does not prove that translation works.

First make an unkeyed request. It must be rejected:

```powershell
Invoke-RestMethod -Uri "$translationBaseUrl/translate" -Method Post -ContentType "application/json" -Body '{"q":"Hello","source":"en","target":"es","format":"text"}' -TimeoutSec 30
```

Repeat with a deliberately invalid key; this must also be rejected:

```powershell
Invoke-RestMethod -Uri "$translationBaseUrl/translate" -Method Post -ContentType "application/json" -Body '{"q":"Hello","source":"en","target":"es","format":"text","api_key":"invalid-test-key"}' -TimeoutSec 30
```

Then enter the key at a masked prompt and test an authorized request:

```powershell
$translationSecureKey = Read-Host "LibreTranslate API key" -AsSecureString
$translationPayload = @{
    q = "Hello"
    source = "en"
    target = "es"
    format = "text"
    api_key = [System.Net.NetworkCredential]::new("", $translationSecureKey).Password
}
try {
    Invoke-RestMethod -Uri "$translationBaseUrl/translate" -Method Post -ContentType "application/json" -Body ($translationPayload | ConvertTo-Json) -TimeoutSec 120
} finally {
    Remove-Variable translationPayload, translationSecureKey -ErrorAction SilentlyContinue
}
```

Expect a JSON response with a nonempty Spanish `translatedText`. Check a few real
service sentences for quality as a separate step.

If Next.js runs inside a VM or container, run the connectivity checks from that
environment instead. `127.0.0.1` always means that environment itself; it does not
automatically mean the Windows host or the translation VM. Use the reachable
private address and keep credentials server-only.

## 8. Check resources, restarts and recovery

In Ubuntu:

```bash
free -h
df -h
sudo docker stats --no-stream
sudo docker compose ps
```

Record idle usage, warm translation usage, first-model-load peaks and the website's
response time during a small sequence of translations. Check Windows host memory
and CPU as well; container figures do not include the full VM overhead.

During the planned verification window:

- Restart the translation container and confirm the key still works and models
  remain available.
- Confirm VM startup after a planned host reboot, without requiring a user to
  sign in interactively.
- Confirm the website and CMS still work and have adequate spare resources.
- Verify that no Internet-facing proxy, IIS rule or router exposes port 5000.

To stop only this translation service:

```bash
cd /opt/jr-libretranslate
sudo docker compose stop libretranslate
```

Keep volumes for recovery. Do not remove existing host networking or disable
Hyper-V as a routine rollback on the shared website host. Future website
integration must fall back to English when the service is stopped or unavailable.

## 9. Hand off to the later website integration

Give the developer the verified internal URL, available language codes, tested
image digest, measured resource usage and the API key through a secure channel.

Proposed server-only settings for that later implementation are:

```dotenv
LIBRETRANSLATE_URL=http://172.28.240.2:5000
LIBRETRANSLATE_API_KEY=<store-the-generated-key-securely>
```

The current frontend does not read these variables. Adding them alone will not
translate the website. Do not add them to a `NEXT_PUBLIC_*` variable or expose
LibreTranslate directly to visitors. Use the existing deployment's secret-loading
mechanism when the integration is implemented.

The application work still needs a protected server-side translation adapter,
persistent result cache, automatic refresh when English content changes, a shared
language selector, remembered choice, browser-language handling and appropriate
fonts. Translate published display text through React; keep enquiry input,
identifiers and URLs outside translation. Verify forms, consent and accessibility
profiles together before enabling it for visitors. No translated CMS copies or
new public language URLs are required for the agreed visitor-facing approach.

## Completion record

- [ ] Actual hosting OS and Next.js process location verified.
- [ ] Host capacity checked and Hyper-V maintenance completed if needed.
- [ ] Ubuntu VM uses an approved private network with outbound access.
- [ ] Docker Engine and Compose work inside the VM.
- [ ] LibreTranslate runs with the selected languages and a pinned image.
- [ ] Missing/wrong API keys are rejected; the authorized translation test passes.
- [ ] Next.js runtime can reach the private endpoint.
- [ ] Resource measurements and restart checks are recorded.
- [ ] API-key state is backed up and credentials are stored securely.
- [ ] Developer has the handoff details for the separate website integration.

## Official references

- [LibreTranslate installation and options](https://docs.libretranslate.com/guides/installation/)
- [LibreTranslate API-key management](https://docs.libretranslate.com/guides/manage_api_keys/)
- [LibreTranslate request format](https://docs.libretranslate.com/guides/api_usage/)
- [Available language models](https://docs.libretranslate.com/guides/supported_languages/)
- [Official container entrypoint and worker setup](https://github.com/LibreTranslate/LibreTranslate/blob/main/scripts/entrypoint.sh)
- [Install Hyper-V on Windows Server](https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/get-started/install-hyper-v)
- [Hyper-V internal NAT networking](https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/setup-nat-network)
- [Docker Engine installation on Ubuntu](https://docs.docker.com/engine/install/ubuntu/)
- [Docker Desktop Windows support limits](https://docs.docker.com/desktop/setup/install/windows-install/)

Commands and configuration were checked against documentation and upstream source
on the date above. They have not been executed on your Windows Server; the
completion record intentionally remains unchecked.
