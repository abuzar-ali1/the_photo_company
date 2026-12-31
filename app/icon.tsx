import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 128, height: 128 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default async function Icon() {
  const logo = await readFile(join(process.cwd(), "public/brand/photo-company-reverse.jpg"));
  return new ImageResponse(
    <div style={{display:"flex", width:128, height:128, overflow:"hidden", background:"#0d0e0c"}}>
      {/* ImageResponse uses its own renderer. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={"data:image/jpeg;base64," + logo.toString("base64")} width={232} height={232}
        style={{position:"absolute", left:-42, top:-46}} alt="" />
    </div>, size,
  );
}
