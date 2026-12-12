# JR Compliance: Ubuntu live-server and CMS migration plan

Prepared: 10 December 2026.

Deploy `jrcompliance.com` and `cms.jrcompliance.com` directly to the new Ubuntu server using its existing Nginx reverse proxy and a separate PM2 deployment. Run JR's PostgreSQL **directly on Ubuntu, without Docker, on its own port `15432`**. The server already hosts other projects and an existing Docker PostgreSQL instance; preserve that container, its current port mapping, data volume, and configuration.

**This document is the only repository change.** No server connection, installation, backup, restore, PM2 operation, Nginx change, DNS change, or application build was performed while preparing it. Section 3 contains read-only discovery commands. Sections 4 onward describe **future deployment actions that write files or change services**; they have not been executed and must not be described as read-only.

Actual server IPs, existing applications, source database details, available resources, DNS records, and port availability still need to be established. Replace `<placeholders>` before using any example.

## 1. Target architecture and repository facts

| Public address | Destination on the new Ubuntu server |
| --- | --- |
| `https://jrcompliance.com` | Nginx → Next.js at `127.0.0.1:18123` |
| `https://cms.jrcompliance.com` | Nginx → Strapi at `127.0.0.1:11337`; admin at `/admin` |
| `https://www.jrcompliance.com` | Nginx → permanent redirect to `https://jrcompliance.com`, preserving the path and query |
| CMS database | A separate native Ubuntu PostgreSQL cluster at `127.0.0.1:15432`, with a JR-only database and role |
| Existing Docker PostgreSQL | Keeps its current container, host port, volume, and configuration |
| CMS media | Persistent JR-only upload directory, outside individual releases |

The three proposed host ports (`18123`, `11337`, and `15432`) are examples, **not confirmed reservations**. Use them only if discovery proves they are free. JR's PostgreSQL port must differ from the existing Docker PostgreSQL's published port. Nginx continues sharing public ports 80/443 with the existing projects through exact hostname matching.

```text
Visitors ── DNS A/AAAA ── Ubuntu public IP ── existing Nginx :443
                                              ├─ jrcompliance.com → Next.js :18123
                                              ├─ cms.jrcompliance.com → Strapi :11337
                                              └─ existing hostnames → existing projects

Strapi ── native Ubuntu PostgreSQL 127.0.0.1:15432 (separate JR cluster/data)
Strapi ── persistent uploads
Strapi ── signed loopback notification → Next.js /api/revalidate

Existing projects ── existing Docker PostgreSQL (unchanged)
```

Cloudflare Tunnel is not part of this design. Cloudflare can remain the DNS provider with these records set to **DNS only**. Direct DNS also works with another provider. No DNS provider migration is necessary.

The plan follows these inspected repository files:

- `frontend/package.json`: Next.js `16.3.0`; a Node server is required. ISR, server routes, and signed cache revalidation rule out static-only deployment.
- `cms/package.json`: Strapi `5.51.2` with PostgreSQL driver `pg`; reproduce the reviewed lockfiles rather than upgrading during migration.
- `cms/config/database.ts`: PostgreSQL is required; the retained SQLite file is not an active migration source.
- `cms/config/plugins.ts`: local upload storage is currently configured. The PostgreSQL database alone does not contain the image files.
- `ecosystem.config.js`: already defines `jr-compliance-frontend` and `jr-compliance-cms`, with one instance each and original ports `8123`/`1337`.
- `cms/src/index.ts`: CMS startup registers revalidation and invokes a legacy-link migration. A first startup is not guaranteed to leave restored data unchanged.
- `prod.md` and `initial_deployement_setup_steps.md`: existing deployment requirements and migration context. Older examples use a test hostname or a `www` canonical; this plan uses the requested apex canonical.

Use a supported, patched Node 22 release as the starting compatibility baseline, then verify it against both locked applications. Keep this migration separate from dependency, Node-major, or PostgreSQL-major upgrades wherever practical. Reassess the dependency-audit issue recorded in `prod.md`; its historical counts are not a current audit result.

## 2. Protect the projects already live

1. Create a dedicated non-root account, `jrdeploy`, with its own Node/PM2 installation and default PM2 home, `/home/jrdeploy/.pm2`. Leave other accounts' PM2 daemons, startup units, and saved process lists alone.
2. Use a new `/srv/jr-compliance/` directory. Never replace a shared `/var/www` tree or copy files into another project's checkout.
3. Add only JR-specific Nginx files and exact `server_name` values. Keep the existing `nginx.conf`, default site, wildcard hosts, and other projects' upstreams and certificates intact.
4. Verify there is no existing owner of these hostnames in the new server's active Nginx configuration. Resolve a duplicate JR hostname explicitly; do not add competing blocks and rely on their order.
5. Create a separate native PostgreSQL cluster named `jrcompliance` on loopback port `15432`, then a restricted JR role/database inside it. Never reuse the existing Docker database volume, change its published port, or restore into its databases. Keep the new native cluster's data/configuration separate too.
6. Do not upgrade global Node, PM2, Nginx, PostgreSQL, or the operating system as a side effect of this deployment. Do not reboot the server.
7. Do not run broad operations such as `pm2 restart all`, `pm2 delete all`, `pm2 kill`, `systemctl restart postgresql`, Docker daemon restarts, firewall resets, or blanket certificate renewal/reconfiguration. Do not stop a shared Cloudflare Tunnel service that may carry other applications.
8. Check CPU, memory, disk, inodes, and database connections. Build the two applications sequentially. If builds would exhaust shared resources, build in a compatible isolated Linux environment and transfer the resulting release instead.
9. A validated Nginx reload is still a shared-server operation. Compare the configuration diff and check existing sites before and after it. Avoid a Nginx restart.

Separate Unix accounts give separate default PM2 sockets and state; see [PM2 multiple-instance behavior](https://pm2.keymetrics.io/docs/usage/specifics/#multiple-pm2-on-the-same-server).

## 3. Read-only discovery before deployment

These checks are for an operator to run later. Do not paste secrets, complete environment files, PM2 environment dumps, or private configuration output into chat or Git.

### 3.1 New Ubuntu server

Run through the server's normal administrative account:

```bash
cat /etc/os-release
uname -m
uptime
free -h
df -h
df -i
ps -eo user,pid,ppid,comm --sort=user
sudo ss -ltnp
sudo docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Ports}}\t{{.Status}}'
systemctl status docker --no-pager
systemctl list-unit-files 'pm2*' 'nginx*' 'postgresql*' 'certbot*'
systemctl list-timers --all --no-pager
systemctl status nginx --no-pager
ls -l /etc/nginx/sites-enabled
sudo nginx -T 2>&1 | awk '/^# configuration file / || /^[[:space:]]*(listen|server_name|include)[[:space:]]/ {print}'
sudo ufw status verbose
getent passwd jrdeploy
node --version
npm --version
psql --version
pg_dump --version
pg_restore --version
pg_lsclusters
```

Some commands may report that a program, account, or directory does not exist. Record the result; do not install anything during discovery. Inspect the provider/security-group rules separately as well as UFW. An inactive UFW does not establish whether the host is reachable or protected.

Check **all listening ports**, including `18123`, `11337`, and `15432`, not just the ports used in the old guide. Also inspect Docker's published-port inventory: Docker NAT bindings may not appear as ordinary listeners in `ss`. `pg_lsclusters` lists native managed clusters, not databases inside Docker; having Docker PostgreSQL does not mean native server binaries are installed. Record the existing database container's name, current published port, and health as a baseline.

Identify which service actually owns ports 80/443. If it is Apache, a container gateway, or another proxy rather than the expected host Nginx, adapt this plan before installing a competing listener.

PM2 inspection must use the account and PM2 home that already own a running daemon. Even `pm2 list` can create a daemon/state when none exists, so it is not part of the strict initial read-only inventory. Avoid `pm2 env` and `pm2 jlist`, which can disclose credentials.

Record representative existing-project URLs and their status, redirects, and important page content before deployment. Use the same URLs after every Nginx reload. Keep detailed configuration snapshots privately for the later deployment, not in the repository.

### 3.2 Current CMS/source server

The repository contains Windows deployment notes; the actual source host may be Windows or Linux. Establish the real source before selecting commands.

Record, without sharing secret values:

| Required fact | Reason |
| --- | --- |
| Source CMS release commit and installed Strapi version | The first target CMS should use matching code and schemas |
| Effective PostgreSQL host, port, database, schema, server version, and extensions | Select the correct source and a compatible destination |
| Actual upload path and storage provider | Copy every original file and generated image variant |
| CMS account/process owner and scheduled jobs/integrations | Identify every writer for the final migration freeze |
| Admin/editor accounts, roles, API-token names and permissions | Verify account and permission continuity |
| Effective secret names and storage locations | Preserve encryption/signing compatibility without printing values |
| All published/draft content, locales, relations, media counts, and representative slugs | Establish an independent comparison baseline |
| Old DNS records, TTLs, tunnel routes, and certificates | Make rollback possible |

Read-only database checks, using actual non-secret connection coordinates and an interactive password prompt:

```bash
psql -X --host='<source-db-host>' --port='<source-db-port>' \
  --username='<source-read-role>' --dbname='<source-cms-db>' --password
```

At the SQL prompt:

```sql
BEGIN TRANSACTION READ ONLY;
SELECT current_database(), current_user, version();
SELECT extname, extversion FROM pg_extension ORDER BY extname;
SELECT schemaname, tablename FROM pg_tables
WHERE schemaname NOT IN ('pg_catalog', 'information_schema')
ORDER BY schemaname, tablename;
COMMIT;
\q
```

For exact table counts, use a repeatable read-only transaction and the discovered CMS schema. This can be expensive on a large database, so schedule appropriately. The following assumes the CMS schema is `public`:

```sql
BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY;
SELECT format('SELECT %L AS table_name, count(*) AS row_count FROM %I.%I;',
              tablename, schemaname, tablename)
FROM pg_tables WHERE schemaname = 'public' ORDER BY tablename
\gexec
COMMIT;
```

Run the same count procedure against the restored database **before first CMS startup**, then compare startup changes separately. Database statistics estimates are not an exact record-count comparison.

### 3.3 DNS and application inventory

From a machine with `dig` installed:

```bash
dig +noall +answer jrcompliance.com A
dig +noall +answer jrcompliance.com AAAA
dig +noall +answer www.jrcompliance.com CNAME
dig +noall +answer www.jrcompliance.com A
dig +noall +answer www.jrcompliance.com AAAA
dig +noall +answer cms.jrcompliance.com CNAME
dig +noall +answer cms.jrcompliance.com A
dig +noall +answer cms.jrcompliance.com AAAA
dig +noall +answer jrcompliance.com CAA
```

Also inspect the authoritative DNS-provider dashboard. A proxied Cloudflare answer will not reveal the origin or the underlying tunnel record. Check effective CAA authorization for every certificate name.

Do not change mail records, nameservers, wildcard records, or the separately used `webhook.jrcompliance.com`, `testhook.jrcompliance.com`, or `test.jrcompliance.com` as part of this migration.

## 4. Future deployment: prepare an isolated JR installation

**Everything from here onward is a future change plan, not read-only execution.** Complete discovery first. Stop on a collision or failed prerequisite instead of changing an existing project to fit these examples.

Use this layout:

```text
/srv/jr-compliance/
  releases/<release-id>/          reviewed Linux application checkout
  current -> releases/<release-id>
  shared/
    cms.env                      mode 0600, owned by jrdeploy
    frontend.env                 mode 0600, owned by jrdeploy
    ecosystem.config.cjs         deployment-only port overrides
    uploads/                     persistent final production media
    uploads-rehearsal/           separate rehearsal media
  backups/                       mode 0700, protected transfer/backup material
```

If `jrdeploy` and these paths are unused, an administrator can create them:

```bash
sudo adduser --disabled-password --gecos '' jrdeploy
sudo install -d -m 0750 -o jrdeploy -g jrdeploy \
  /srv/jr-compliance /srv/jr-compliance/releases /srv/jr-compliance/shared
sudo install -d -m 0700 -o jrdeploy -g jrdeploy /srv/jr-compliance/backups
sudo install -d -m 0750 -o jrdeploy -g jrdeploy \
  /srv/jr-compliance/shared/uploads /srv/jr-compliance/shared/uploads-rehearsal
```

Provide this account with the approved Node runtime using an isolated user installation. If PM2 is missing, install a reviewed version into that user-owned runtime/prefix, without `sudo npm install -g`. Do not change the runtime, shell profile, or PM2 package used by other project owners.

As `jrdeploy`, create a fresh release from the reviewed source commit:

```bash
git clone '<repository-ssh-url>' /srv/jr-compliance/releases/<release-id>
git -C /srv/jr-compliance/releases/<release-id> checkout --detach <reviewed-commit-sha>
git -C /srv/jr-compliance/releases/<release-id> status --short
```

Do not copy Windows/macOS `node_modules`, generated builds, `.env.local`, `.tmp`, SQLite files, or the legacy `site/` archive as the deployed application. Install with each committed lockfile on compatible Linux. Git supplies the application/schema definitions, not current CMS records or uploaded files.

Create protected environment files under `shared/` with the templates in section 6. In the fresh release, link them as `cms/.env` and `frontend/.env.production.local`. Link `cms/public/uploads` to the selected persistent upload directory. These destination paths must be absent before creating links; investigate unexpected existing files rather than overwriting them.

Example links for the **final** release, after its files and data are ready:

```bash
ln -s /srv/jr-compliance/shared/cms.env \
  /srv/jr-compliance/releases/<release-id>/cms/.env
ln -s /srv/jr-compliance/shared/frontend.env \
  /srv/jr-compliance/releases/<release-id>/frontend/.env.production.local
ln -s /srv/jr-compliance/shared/uploads \
  /srv/jr-compliance/releases/<release-id>/cms/public/uploads
ln -s /srv/jr-compliance/releases/<release-id> /srv/jr-compliance/current
```

For rehearsal, use its own environment file, upload directory, and database. Do not accidentally attach the rehearsal CMS to final production data.

## 5. Future deployment: copy the current CMS completely

### 5.1 Preferred method: PostgreSQL backup plus uploads

For this PostgreSQL-to-PostgreSQL server move, use a **single-database logical backup and restore** with the matching source CMS release. This preserves CMS tables, content IDs, relations, drafts/publications, admin accounts, roles, and token records. The full uploads directory is a separate, equally necessary part of the migration.

Preserve the current CMS secrets during the initial clone: `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, and `ENCRYPTION_KEY`, plus any other effective plugin/session secrets in use. Token records alone do not establish that old tokens still work. Copy the existing frontend reader token securely and verify it; rotate secrets/tokens later as a separate coordinated change.

Use a PostgreSQL client compatible with the source server and restore to the same supported major where possible. Do not restore into an older server major. `pg_dump` can take a consistent database snapshot while readers continue, but it does not synchronize separately stored media; see [PostgreSQL backup/version behavior](https://www.postgresql.org/docs/current/app-pgdump.html).

The destination is the new **native** JR cluster at `127.0.0.1:15432`, not the existing Docker PostgreSQL instance. Moving a logical backup from Docker or another host to native PostgreSQL is supported when versions/extensions are compatible; do not copy a Docker data volume or PostgreSQL's physical data directory. Keep the existing container running unchanged and keep JR's port private.

### 5.2 Rehearse before the final copy

1. Take a protected rehearsal dump and media copy from the verified source. Record checksums and counts.
2. Restore to a new `jr_compliance_cms_rehearsal` database and `uploads-rehearsal` directory. Use the exact CMS release and retained secrets.
3. Verify the restored tables before startup. Then build/start only the isolated target CMS and check startup migrations, admin login, token reads, content relationships, and media.
4. Use a rehearsal-only frontend/notification configuration. Do not allow rehearsal publishes to invalidate the old production frontend or invoke unrelated production integrations.
5. Record the transfer time, restore time, extra disk/memory usage, and required CMS editing downtime. A readable archive or successful table listing alone is not a restore test.
6. Keep the rehearsal copy separate. The final migration gets a new empty production database and a fresh final media copy, so rehearsal content or test uploads cannot leak into production.

### 5.3 Create a separate native PostgreSQL cluster on port 15432

Use Ubuntu's native PostgreSQL server packages and `postgresql-common` cluster management. Choose `<pg-major>` from the verified source/target compatibility check, rather than assuming the major used by the unrelated Docker instance.

If the native server binaries are absent, prepare their installation before cluster creation. Inspect the versioned package transaction so it does not upgrade existing services. **Prevent automatic creation/startup of a default `main` cluster on port 5432 during package installation**: `postgresql-common` supports `create_main_cluster = false` in `/etc/postgresql-common/createcluster.conf`. Preserve any pre-existing file/settings, arrange package service-start policy as required, and restore the prior creation policy after installation. Do not run a blind `apt install postgresql` and let package defaults select/start a competing instance.

After the selected native binaries and cluster tools are installed, confirm `jrcompliance`, port `15432`, and its data/configuration paths are unused. Create only this cluster, without starting it yet:

```bash
sudo pg_createcluster <pg-major> jrcompliance \
  --port=15432 \
  --datadir=/var/lib/postgresql/<pg-major>/jrcompliance \
  --start-conf=auto \
  -o "listen_addresses=127.0.0.1" \
  -o "password_encryption=scram-sha-256" \
  -- --auth-local=peer --auth-host=scram-sha-256
```

This is a future initialization command that writes a new cluster. It must never target an existing data directory. Ubuntu/Debian supports independently named clusters and explicit ports; see [`pg_createcluster`](https://manpages.debian.org/bookworm/postgresql-common/pg_createcluster.1.en.html).

The JR-specific locations are:

| Item | Location/value |
| --- | --- |
| TCP listener | `127.0.0.1:15432` |
| Data | `/var/lib/postgresql/<pg-major>/jrcompliance/` |
| Configuration/authentication | `/etc/postgresql/<pg-major>/jrcompliance/` |
| Log | `/var/log/postgresql/postgresql-<pg-major>-jrcompliance.log` |
| systemd service | `postgresql@<pg-major>-jrcompliance` |

Before starting it, review the new cluster's authentication rules and set resource/connection limits that fit the server alongside the existing Docker database. Do not change Docker networking or its Compose files. Start only the named native unit:

```bash
sudo systemctl start postgresql@<pg-major>-jrcompliance
systemctl status postgresql@<pg-major>-jrcompliance --no-pager
pg_lsclusters
sudo ss -ltnp
sudo docker ps --format 'table {{.Names}}\t{{.Ports}}\t{{.Status}}'
```

Verify that `15432` binds only `127.0.0.1`, the existing Docker port/status is unchanged, and no unintended native `main` cluster was started. The `auto` startup policy integrates the new named cluster with native boot startup; verify that integration without rebooting this shared server. Manage this database with its named systemd unit, not PM2 or a blanket PostgreSQL service restart. See [cluster-specific service control](https://manpages.debian.org/bookworm/postgresql-common/pg_ctlcluster.1.en.html).

Connect explicitly to JR's port through its native local socket as the database administrator:

```bash
sudo -u postgres psql -X --host=/var/run/postgresql --port=15432 --dbname=postgres
```

Verify the destination before running any creation SQL:

```sql
\conninfo
SHOW port;
SHOW data_directory;
SHOW listen_addresses;
```

Expect `15432`, the JR data directory above, and `127.0.0.1`. Stop if any value differs. The following SQL belongs only to this new native JR cluster; confirm both role/database names are new:

```sql
CREATE ROLE jr_compliance_prod LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION;
\password jr_compliance_prod
CREATE DATABASE jr_compliance_cms_prod OWNER jr_compliance_prod TEMPLATE template0;
\connect jr_compliance_cms_prod
GRANT USAGE, CREATE ON SCHEMA public TO jr_compliance_prod;
\q
```

Use an interactive password or the server's secret manager, not a password pasted into shell history. Ensure URL-sensitive password characters are encoded correctly in `DATABASE_URL`. The application role owns its own objects and is not a superuser. Create the separate rehearsal database in this same new native cluster when rehearsing; leave all existing Docker databases alone.

Verify the application's TCP/password connection separately:

```bash
psql -X --host=127.0.0.1 --port=15432 \
  --username=jr_compliance_prod --dbname=jr_compliance_cms_prod --password
```

If `15432` is occupied, choose another unused loopback port and consistently update cluster creation/configuration, CMS `DATABASE_URL`, and every target backup/restore/connection command below. The source database's port remains whatever it currently uses.

### 5.4 Final write freeze and source backup

Schedule a CMS editing maintenance window. Freeze all source editors, uploads/deletes, scheduled writers, imports, and integrations that mutate this CMS. Keep the new CMS closed to editorial writes too. A verbal editor freeze is insufficient if automated writers are still active.

The old frontend may continue serving readers. If the source cannot reliably serve read-only traffic during the freeze, stop **only the source JR CMS process** and account for temporary CMS/API unavailability and possible old-frontend fallback behavior. Do not stop a shared tunnel, database, or another application's processes.

With all content/media writes frozen, take the final database dump and upload archive from the same frozen state. For a Linux source/authorized backup runner, the following writes backup files but does not perform SQL writes to the source:

```bash
umask 077
JR_TRANSFER_DIR='<protected-backup-directory>'
pg_dump --host='<source-db-host>' --port='<source-db-port>' \
  --username='<source-backup-role>' --dbname='<source-cms-db>' --password \
  --format=custom --no-owner --no-privileges \
  --file="$JR_TRANSFER_DIR/cms-final.dump"
tar -C '<actual-source-cms-directory>/public' \
  -czf "$JR_TRANSFER_DIR/cms-final-uploads.tar.gz" uploads
```

If the source is Windows, run the matching PostgreSQL executable there rather than opening its database to the internet. PowerShell example:

```powershell
& 'C:\Program Files\PostgreSQL\<source-major>\bin\pg_dump.exe' `
  --host=127.0.0.1 --port=<source-db-port> `
  --username=<source-backup-role> --dbname=<source-cms-db> --password `
  --format=custom --no-owner --no-privileges `
  --file='D:\<protected-backup-directory>\cms-final.dump'
if ($LASTEXITCODE -ne 0) { throw 'Database backup failed' }
tar -C 'C:\<actual-source-project>\cms\public' `
  -czf 'D:\<protected-backup-directory>\cms-final-uploads.tar.gz' uploads
if ($LASTEXITCODE -ne 0) { throw 'Upload backup failed' }
Get-FileHash 'D:\<protected-backup-directory>\cms-final.dump' -Algorithm SHA256
Get-FileHash 'D:\<protected-backup-directory>\cms-final-uploads.tar.gz' -Algorithm SHA256
```

Use the real uploads backing directory if the source uses a link or volume; do not archive just a link. Include original images, thumbnails/variants, nested directories, and filename case. If source inspection finds an object-storage provider instead, use its provider-specific object backup/copy procedure and verify every stored URL; the local-upload commands above are then insufficient.

### 5.5 Transfer and restore to the new empty target

Transfer the two backup files through SFTP/SCP or an equivalent encrypted channel into `/srv/jr-compliance/backups/`. Transfer secrets separately through the protected secret process. The database dump contains account/token data and is **not encrypted merely because it uses custom format**; encrypt retained/off-server copies and restrict permissions.

Compare SHA-256 checksums on both ends before restore. Linux examples:

```bash
sha256sum /srv/jr-compliance/backups/cms-final.dump
sha256sum /srv/jr-compliance/backups/cms-final-uploads.tar.gz
pg_restore --list /srv/jr-compliance/backups/cms-final.dump
tar -tzf /srv/jr-compliance/backups/cms-final-uploads.tar.gz
```

Confirm the CMS is not running against the target and `jr_compliance_cms_prod` has no application tables. Explicitly verify the target host/database/user before proceeding. Restore as the restricted JR role:

```bash
pg_restore --host=127.0.0.1 --port=15432 \
  --username=jr_compliance_prod --dbname=jr_compliance_cms_prod --password \
  --no-owner --no-privileges --exit-on-error --single-transaction \
  /srv/jr-compliance/backups/cms-final.dump
tar --no-same-owner --no-same-permissions \
  -C /srv/jr-compliance/shared \
  -xzf /srv/jr-compliance/backups/cms-final-uploads.tar.gz
```

Run extraction as `jrdeploy`, after confirming the archive contains only the expected relative `uploads/` tree and no escaping paths/links. The final uploads directory must be empty beforehand. Do not merge a final dump into an already-running CMS, use `pg_restore --clean` against a populated database, copy PostgreSQL's live data directory, or use `pg_dumpall` for this application move.

After restore, compare exact table counts and upload-file counts/bytes with the frozen source. Then check permissions, relations, publications, and representative image contents. If a restore fails, investigate it on the isolated target; do not modify the source to compensate.

### 5.6 Alternative: Strapi content/files export

If a database clone is unavailable, a rehearsed encrypted Strapi `content,files` export/import is an alternative. It requires matching schemas, does not carry admin users/API tokens, and replaces target data/uploads. Recreate target accounts, permissions, and the frontend token explicitly. Never point an import at the live source or another project's database. See [Strapi export](https://docs.strapi.io/cms/features/data-management/export) and [Strapi import](https://docs.strapi.io/cms/features/data-management/import).

Do not combine both methods on one target or use seed flags to reconstruct approved CMS content. Do not run a Strapi export directly against an immutable source without considering its application initialization/bootstrap; use a scratch copy when source immutability is required.

## 6. Future deployment: production environment

Create these files privately before either application build. Their real files must be owned by `jrdeploy`, mode `0600`, and excluded from Git/backups that lack secret protection. Keep conflicting `.env.local` files and inherited old PM2 environment values out of the fresh release.

### `/srv/jr-compliance/shared/cms.env`

```dotenv
NODE_ENV=production
HOST=127.0.0.1
PORT=11337
PUBLIC_URL=https://cms.jrcompliance.com
IS_PROXIED=true
MCP_ENABLED=false
CORS_ORIGINS=https://jrcompliance.com

# Preserve the CURRENT CMS values for the initial database clone.
APP_KEYS=<existing-comma-separated-app-keys>
API_TOKEN_SALT=<existing-value>
ADMIN_JWT_SECRET=<existing-value>
TRANSFER_TOKEN_SALT=<existing-value>
JWT_SECRET=<existing-value>
ENCRYPTION_KEY=<existing-value>

DATABASE_CLIENT=postgres
DATABASE_URL=postgres://jr_compliance_prod:<url-encoded-password>@127.0.0.1:15432/jr_compliance_cms_prod
# Dedicated native Ubuntu PostgreSQL, reached over same-server loopback.
DATABASE_SSL=false
DATABASE_SSL_REJECT_UNAUTHORIZED=true
DATABASE_SCHEMA=public
DATABASE_POOL_MIN=0
DATABASE_POOL_MAX=5

SEED_DEMO_CONTENT=false
SEED_COMPANY_REGISTRATION_PAGES=false
SEED_MCA_SERVICE_PAGES=false
SEED_LEAD_FORM_SETTINGS=false

NEXT_REVALIDATE_URL=http://127.0.0.1:18123/api/revalidate
STRAPI_REVALIDATE_SECRET=<same-protected-shared-value-as-frontend>
```

Adjust the schema if discovery finds a non-`public` schema. Size the pool within the dedicated native cluster's connection budget and the whole server's memory budget. The existing Docker PostgreSQL has independent settings. Carry over any effective email/provider configuration needed by the source; verify password-reset email delivery separately. Changing `PUBLIC_URL` or admin build configuration requires rebuilding the CMS.

### `/srv/jr-compliance/shared/frontend.env`

```dotenv
STRAPI_URL=https://cms.jrcompliance.com
STRAPI_API_TOKEN=<working-read-only-frontend-token>
STRAPI_REVALIDATE_SECRET=<exactly-the-same-value-as-cms>
SITE_URL=https://jrcompliance.com
LEAD_WEBHOOK_BASE_URL=https://webhook.jrcompliance.com

# Direct DNS/Nginx deployment: disable optional Cloudflare cache purging.
CLOUDFLARE_ZONE_ID=
CLOUDFLARE_API_TOKEN=
CLOUDFLARE_PURGE_HOSTNAMES=

# No trusted geolocation provider is assumed on plain Nginx.
PRIVACY_GEO_SHARED_SECRET=
PRIVACY_GEO_COUNTRY_HEADER=x-jr-country
PRIVACY_CONSENT_MAX_AGE_DAYS=
PRIVACY_CONSENT_REVISION=2
```

Preserve an already-approved consent revision/renewal setting if the actual source has one. With no trusted geolocation provider, the app uses its unknown-region policy; do not manufacture country values or trust visitor-supplied Cloudflare headers.

Keep `STRAPI_URL` on the public CMS HTTPS hostname. A loopback URL would also become the origin for browser-visible relative media URLs. Never use a `NEXT_PUBLIC_*` variable for a token or secret. The reader token needs all currently used content/media read permissions, including Global and Legal collections, without write permissions or opening the Public role.

## 7. Future deployment: PM2 without touching existing daemons

Use only `jrdeploy` for these commands, with its approved Node binary on `PATH` and no inherited `PM2_HOME` from another account. The two processes remain single-instance forked applications. The frontend cache and request limiter currently assume one process; extra instances need application changes.

The repository's PM2 file hardcodes `8123`/`1337`. Changing only `.env` will not override those PM2 values. To use the proposed free ports without editing the application repository, create this deployment-only wrapper at `/srv/jr-compliance/shared/ecosystem.config.cjs`:

```javascript
const base = require('/srv/jr-compliance/current/ecosystem.config.js');
const ports = {
  'jr-compliance-frontend': '18123',
  'jr-compliance-cms': '11337',
};

module.exports = {
  apps: base.apps.map((app) => {
    if (!Object.prototype.hasOwnProperty.call(ports, app.name)) {
      throw new Error(`Unexpected PM2 app: ${app.name}`);
    }
    const production = {
      NODE_ENV: 'production',
      HOST: '127.0.0.1',
      PORT: ports[app.name],
    };
    return {
      ...app,
      env: { ...app.env, ...production },
      env_production: { ...app.env_production, ...production },
    };
  }),
};
```

If a proposed port is occupied, choose a different free one and update the wrapper, matching environment file, Nginx upstream, private health checks, and CMS `NEXT_REVALIDATE_URL` together. Never stop the occupying application.

Build the restored CMS first, with the final environment already present:

```bash
cd /srv/jr-compliance/current/cms
npm ci
npm run build
pm2 startOrReload /srv/jr-compliance/shared/ecosystem.config.cjs \
  --only jr-compliance-cms --env production --update-env
curl -i http://127.0.0.1:11337/_health
```

The first startup may run schema synchronization and the repository's legacy-link migration. Compare its effects against rehearsal and the frozen source before proceeding. Do not point the target CMS at the source database even temporarily.

Build the frontend only when its CMS hostname is confirmed to reach the restored target from the new server, as described in section 10:

```bash
cd /srv/jr-compliance/current/frontend
npm ci
npm run typecheck
npm run build
pm2 startOrReload /srv/jr-compliance/shared/ecosystem.config.cjs \
  --only jr-compliance-frontend --env production --update-env
curl -I http://127.0.0.1:18123/
pm2 status
pm2 logs jr-compliance-cms --lines 80 --nostream
pm2 logs jr-compliance-frontend --lines 80 --nostream
```

Review logs privately. A frontend `200` can come from bundled fallback content, so it does not prove that CMS data was copied or read successfully.

Once both processes pass validation, configure only this user's boot persistence:

```bash
pm2 startup systemd -u jrdeploy --hp /home/jrdeploy
```

Run the exact privileged startup command PM2 prints after confirming its user, home, Node path, and service name identify this JR deployment. Then, as `jrdeploy`:

```bash
pm2 save
systemctl status pm2-jrdeploy --no-pager
```

Do not replace another account's startup unit or saved process list. Boot persistence can be inspected without rebooting the shared server. See [PM2 startup and saved process lists](https://pm2.keymetrics.io/docs/usage/startup/).

Arrange bounded log retention for this PM2 account and the new JR Nginx logs, following the host's existing rotation method. Avoid changing other accounts' logging configuration.

## 8. Future deployment: HTTPS before the DNS switch

Use a publicly trusted certificate on Nginx, not a Cloudflare Origin CA certificate intended for a proxied origin. Obtain it before moving application traffic by using **DNS-01 validation** with the existing certificate tooling and an automated provider plugin. This does not require a Tunnel or a Cloudflare-proxied DNS record.

Inspect existing certificate names privately first. Use the new name `jr-compliance-prod` only if it is unused. Request the apex, CMS, and `www` names only after confirming ownership and the planned `www` redirect.

If Cloudflare is the DNS provider and the compatible DNS plugin is installed, an example is:

```bash
sudo certbot certonly --dns-cloudflare \
  --dns-cloudflare-credentials /etc/letsencrypt/jr-compliance-dns.ini \
  --cert-name jr-compliance-prod \
  -d jrcompliance.com -d www.jrcompliance.com -d cms.jrcompliance.com
```

The credentials file is administrator-owned, mode `0600`, and contains a token with only the DNS permissions needed for the relevant zone. Use the matching plugin if DNS is elsewhere. Installing a missing plugin is a separately reviewed host package change; use the host's existing Certbot installation method rather than installing a second competing Certbot.

Use `certonly` to avoid automatic edits to other Nginx sites. Do not use standalone validation that stops the active web server. Manual DNS validation is a temporary option only if automatic renewal is subsequently established. See [Certbot DNS validation, certificate selection, and renewal](https://eff-certbot.readthedocs.io/en/stable/using.html).

Confirm the actual generated paths before enabling TLS configuration:

```text
/etc/letsencrypt/live/jr-compliance-prod/fullchain.pem
/etc/letsencrypt/live/jr-compliance-prod/privkey.pem
```

Test renewal for this certificate only:

```bash
sudo certbot renew --cert-name jr-compliance-prod --dry-run
```

Use the existing renewal scheduler and a deploy hook scoped to this certificate. After successful renewal, the hook must validate Nginx and gracefully reload it only if validation succeeds; it must not restart Nginx. Check existing global hooks before running even a scoped dry run, and independently verify the reload hook. Do not alter another certificate's renewal settings or create duplicate renewal timers.

## 9. Future deployment: add JR-only Nginx routing

Take protected backups of the active Nginx configuration and relevant certificate metadata first. Confirm `/etc/nginx/sites-enabled/*` is included in the running Nginx `http` context. If the host uses a different layout, put the new file in its existing included location instead of changing the global configuration.

### 9.1 JR proxy snippet

Create `/etc/nginx/snippets/jr-compliance-proxy.conf` as a new JR-only file:

```nginx
proxy_http_version 1.1;
proxy_set_header Host $host;
proxy_set_header X-Real-IP $remote_addr;
proxy_set_header X-Forwarded-For $remote_addr;
proxy_set_header X-Forwarded-Host $host;
proxy_set_header X-Forwarded-Port $server_port;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_set_header Connection "";

# Plain Nginx does not attest country. Remove visitor-supplied attestations.
proxy_set_header X-JR-Country "";
proxy_set_header X-JR-Geo-Token "";
proxy_set_header CF-IPCountry "";
```

This direct-origin design overwrites the client address headers rather than trusting an incoming chain. Inspect inherited `real_ip_header`/`set_real_ip_from` settings: `$remote_addr` must represent a trustworthy client address for this listener. If a load balancer or CDN remains in front, explicitly design its trusted-hop handling before using this template. Retain the browser's `Sec-GPC` header.

### 9.2 Hostname-specific server blocks

Create `/etc/nginx/sites-available/jr-compliance-prod.conf` only after the certificate exists:

```nginx
# Included from http context; this zone name must be unique on the server.
limit_req_zone $binary_remote_addr zone=jr_prod_leads:10m rate=10r/m;

server {
    listen 80;
    server_name jrcompliance.com www.jrcompliance.com cms.jrcompliance.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name www.jrcompliance.com;
    ssl_certificate /etc/letsencrypt/live/jr-compliance-prod/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/jr-compliance-prod/privkey.pem;
    return 301 https://jrcompliance.com$request_uri;
}

server {
    listen 443 ssl;
    server_name jrcompliance.com;
    ssl_certificate /etc/letsencrypt/live/jr-compliance-prod/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/jr-compliance-prod/privkey.pem;

    access_log /var/log/nginx/jr-compliance-frontend.access.log;
    error_log /var/log/nginx/jr-compliance-frontend.error.log;

    # Strapi calls Next directly over loopback, bypassing public Nginx.
    location ^~ /api/revalidate {
        return 403;
    }

    location = /api/leads {
        client_max_body_size 16k;
        limit_req zone=jr_prod_leads burst=5 nodelay;
        limit_req_status 429;
        include /etc/nginx/snippets/jr-compliance-proxy.conf;
        proxy_connect_timeout 5s;
        proxy_read_timeout 30s;
        proxy_pass http://127.0.0.1:18123;
    }

    location / {
        include /etc/nginx/snippets/jr-compliance-proxy.conf;
        proxy_buffering off;
        proxy_connect_timeout 5s;
        proxy_read_timeout 60s;
        proxy_pass http://127.0.0.1:18123;
    }
}

server {
    listen 443 ssl;
    server_name cms.jrcompliance.com;
    ssl_certificate /etc/letsencrypt/live/jr-compliance-prod/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/jr-compliance-prod/privkey.pem;

    access_log /var/log/nginx/jr-compliance-cms.access.log;
    error_log /var/log/nginx/jr-compliance-cms.error.log;
    client_max_body_size 20m;
    add_header X-Robots-Tag "noindex, nofollow" always;

    location / {
        include /etc/nginx/snippets/jr-compliance-proxy.conf;
        proxy_connect_timeout 5s;
        proxy_read_timeout 120s;
        proxy_pass http://127.0.0.1:11337;
    }
}
```

The template is IPv4-only. Add matching IPv6 listeners only if the host actually supports working IPv6 and you intend to publish the new AAAA record. Do not make any JR block a `default_server` or add wildcard names. Align the upload size with the verified Strapi policy.

Do not add a global proxy cache: it could serve stale CMS pages or cache personalized responses. Review the server's inherited TLS policy and cache directives for these hosts. After HTTPS passes validation, add host-scoped HSTS under the existing production policy without `includeSubDomains` or `preload`, since other subdomains are outside this migration. Apply any approved CSP after checking CMS images, YouTube embeds, and the existing consultation/contact collectors; do not invent a restrictive policy that breaks them.

Enable only the new site, then validate. The following commands are future configuration changes:

```bash
sudo ln -s /etc/nginx/sites-available/jr-compliance-prod.conf \
  /etc/nginx/sites-enabled/jr-compliance-prod.conf
sudo nginx -t
```

Proceed only after a successful test **and review of warnings**, including duplicate server names, plus a diff showing only intended JR additions. Then:

```bash
sudo systemctl reload nginx
```

Check all representative existing-project URLs immediately. Nginx supports a graceful configuration reload; see [Nginx reload behavior](https://nginx.org/en/docs/control.html#reconfiguration). Do not use that behavior as a substitute for configuration and site checks.

If public 80/443 are not already allowed, add narrowly scoped host/provider rules while retaining the existing SSH port and every current project rule. Do not enable/reset UFW blindly. Keep application ports `18123`/`11337` and native PostgreSQL port `15432` unreachable externally; do not add an Nginx route or public firewall opening for the database.

## 10. Future deployment: validation and staged DNS cutover

### 10.1 Before changing DNS

At least one **existing DNS TTL period** before migration, lower only the relevant JR records' TTL where supported. Record their complete previous values, including tunnel CNAME targets and proxy status. DNS caches can outlive the cutover window; lowering a TTL immediately before switching does not expire older cached answers.

With the final frozen data restored, the target CMS started, and TLS/Nginx configured, test the target directly from an external machine:

```bash
JR_NEW_IPV4='<new-server-public-ipv4>'
curl --resolve "cms.jrcompliance.com:443:$JR_NEW_IPV4" \
  -I https://cms.jrcompliance.com/admin
curl --resolve "cms.jrcompliance.com:443:$JR_NEW_IPV4" \
  -I https://cms.jrcompliance.com/uploads/<verified-migrated-image>
```

Use a temporary **operator-workstation** hosts override for interactive browser checks when needed. Do not edit the shared Ubuntu server's `/etc/hosts`: other applications could consume the same CMS hostname. Do not bypass certificate validation with `curl -k`.

Verify the CMS database identity, admin login, permissions, read-only reader token, exact content counts, representative relations/locales, publication states, and original/variant media files. Review restored absolute URLs for old hostnames, Windows paths, `localhost`, or test origins. An old hostname may be valid historical content; do not run blanket string replacement SQL.

### 10.2 Move CMS first, keeping edits frozen

**A frontend request made with `curl --resolve` changes only that client's connection. It does not change the server-side Next.js process's DNS resolution of `STRAPI_URL`.** A green frontend page before the CMS cutover might still be reading the old CMS or fallback data.

Use this order to avoid a shared-host DNS override:

1. Keep source and target editorial writes frozen. Complete direct target CMS checks first.
2. Change only `cms.jrcompliance.com` to the new server's address in DNS-only mode. Replace a tunnel CNAME when necessary; a CNAME cannot coexist with an A record at the same name.
3. Set a correct AAAA record only if target IPv6 is fully configured; otherwise remove the stale CMS AAAA record. Do not leave IPv6 visitors reaching the old host.
4. From the new Ubuntu server, verify public CMS resolution and a request through its normal resolver reach the new target. Confirm this with target access logs and target database-backed content, not DNS answers alone.
5. Build/start the final frontend with the environment in section 6. If a frontend build/process was used earlier for rehearsal, rebuild and restart it now so old CMS/fallback data is not baked into the final release.
6. Keep the old source available for rollback and read traffic as planned, with its writers still frozen. Account for any old frontend that also consumes `cms.jrcompliance.com`: during this stage it will begin reading the target CMS too.

If CMS validation fails, restore its old DNS record and keep the public-site DNS unchanged. Do not proceed to the next hostname.

### 10.3 Validate the final frontend on the new server

```bash
curl --resolve "jrcompliance.com:443:$JR_NEW_IPV4" \
  -I https://jrcompliance.com/
curl --resolve "www.jrcompliance.com:443:$JR_NEW_IPV4" \
  -I 'https://www.jrcompliance.com/about-us?check=1'
curl --resolve "jrcompliance.com:443:$JR_NEW_IPV4" \
  -I https://jrcompliance.com/api/revalidate
curl --resolve "jrcompliance.com:443:$JR_NEW_IPV4" \
  -I https://jrcompliance.com/robots.txt
curl --resolve "jrcompliance.com:443:$JR_NEW_IPV4" \
  -I https://jrcompliance.com/sitemap.xml
```

Required results include a healthy public page, the `www` redirect preserving path/query, and `403` for the public revalidation route. Check page bodies and assets as well as status codes. Use representative CMS-only routes, especially Global pages, to detect silent fallback behavior. Check canonicals, sitemap URLs, and CMS SEO overrides for the apex origin. Inspect actual public-page robots metadata/headers rather than assuming older pre-launch notes still describe the current code.

### 10.4 Move the public site and finish live verification

1. Change only the apex A record to the new public IPv4 in DNS-only mode. Set a working new AAAA record or remove a stale one. Update `www` to the new destination if it is part of the planned redirect.
2. Leave unrelated subdomains, MX/TXT/NS/wildcard records, and shared tunnel connectors unchanged.
3. Check authoritative and ordinary resolver results, HTTP→HTTPS redirects, TLS hostname/chain validity, and both domains from outside the server. Verify real IPv6 requests if AAAA is published.
4. Verify the new frontend is reading the target CMS and that migrated media loads in a browser. Confirm login and role boundaries after normal public DNS resolution.
5. While general editing is still paused, make one controlled target CMS publish/media change. Verify the signed notification reaches `http://127.0.0.1:18123/api/revalidate` and the relevant page updates. This is the first intentional target content write and must be recorded for rollback.
6. Make one clearly marked live consultation submission with the business owner's normal test procedure. Confirm downstream receipt at the existing webhook service. For contact measurement, confirm actual collector success/storage, not just an OPTIONS response. These are live write tests, not read-only checks.
7. Confirm cookie/privacy behavior and that browser requests do not expose CMS tokens. Check YouTube/media rendering and existing contact links.
8. Recheck every existing project's baseline URLs, process health, server memory/disk, Nginx logs, and PostgreSQL connection usage.
9. Save the JR PM2 process list, verify its startup unit and certificate renewal coverage, then reopen normal editing **only on the new CMS**. Keep the source CMS protected from further writes for the entire rollback window.

If a write test reveals a problem, keep general editing paused and follow the appropriate rollback branch below.

## 11. Rollback without losing CMS changes

Keep the old release, old domain configuration, source database/media, final transfer files, and the new target backups throughout an agreed observation period. Do not revoke the old TLS certificate or delete old JR tunnel routes immediately after switching DNS.

| Failure point | Recovery |
| --- | --- |
| Before any DNS change | Leave the old site live; stop only the new JR processes if needed and correct the isolated target |
| CMS moved, apex still old, target has accepted no writes | Restore the old CMS DNS record/proxy setting, verify the source CMS, and end its write freeze only after target traffic is contained |
| Both hosts moved, target has accepted no writes | Restore the recorded JR DNS records; preserve working HTTPS on both origins during cache propagation; keep target writes blocked |
| Target has accepted any writes, including validation publishes/uploads | Freeze target writers, back up target PostgreSQL and media, and reconcile or reverse-migrate the changes before reopening the old CMS. A DNS-only rollback would lose those changes |
| New Nginx site causes regression to another project | Disable/restore only the new JR configuration changes, validate the complete Nginx configuration, then gracefully reload and recheck the original project URLs |

During rollback, cached DNS may still send readers to the new server. Keep a functioning read path wherever practical and ensure only one CMS accepts writes. Do not immediately stop both new processes merely because DNS has been reverted.

For application-code rollback on the target, reactivate the previous complete release and reload only its named JR process through the deployment wrapper. A CMS schema migration can require a compatible database/media restore as well; changing a symlink alone is not a safe database rollback. Never restore JR data over another project.

Retire old JR-only tunnel hostname routes and old infrastructure only after the observation window, backup verification, and confirmation that they carry no other project. The new site needs no running tunnel.

## 12. Ongoing operation after migration

- Back up the JR PostgreSQL database and persistent uploads together, protect secrets separately, keep encrypted off-server copies, and rehearse restores. Monitor backup success, not just scheduling.
- Monitor both public HTTPS endpoints, certificate expiry, PM2 health, disk/inodes, memory, database capacity, failed revalidation, and failed lead delivery. Keep logs bounded.
- Monitor JR's native `postgresql@<pg-major>-jrcompliance` unit and port `15432` independently of the existing Docker database. Always specify the target port for backups and maintenance; never assume the default `5432` points to JR.
- For CMS copy/media edits, save and publish in Strapi; no code deployment is needed. Verify the frontend update and media persistence.
- For code releases, use a new reviewed release directory. Attach the protected environment and persistent uploads, install/build there, then switch the active release and reload only the affected JR process. Do not run `npm ci` or overwrite `.next`/CMS builds inside a release currently serving traffic.
- Keep the dedicated PM2 startup unit's Node path current when that user's runtime changes. Treat runtime/security upgrades as planned changes, with the shared server's other projects accounted for.

The migration is complete when both requested domains use the new Ubuntu origin over valid HTTPS, copied CMS data/accounts/media are verified, publish updates and lead delivery work, JR-only reboot persistence and certificate renewal are configured, backups are recoverable, and the pre-existing projects pass their original checks.
