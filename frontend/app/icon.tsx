import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = {
  width: 512,
  height: 512,
};

export const contentType = "image/png";

export const alt = "JR Compliance";

export default async function Icon() {
  const logo = await readFile(join(process.cwd(), "public/images/jr-whatsapp-icon.png"));

  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "white",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <img
          alt=""
          src={`data:image/png;base64,${logo.toString("base64")}`}
          width={464}
          height={464}
        />
      </div>
    ),
    size,
  );
}
