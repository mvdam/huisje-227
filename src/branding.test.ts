import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

function pngSize(path: string) {
  const image = readFileSync(path);
  expect(image.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
  return [image.readUInt32BE(16), image.readUInt32BE(20)];
}

test("browser and app icons reference real images of their declared sizes", () => {
  const manifest = JSON.parse(readFileSync("public/manifest.json", "utf8"));
  for (const icon of manifest.icons) {
    expect(existsSync(join("public", icon.src))).toBe(true);
    if (icon.type === "image/png") expect(pngSize(join("public", icon.src)).join("x")).toBe(icon.sizes);
  }
  expect(manifest.icons.some((icon: { purpose?: string }) => icon.purpose === "maskable")).toBe(true);
  for (const size of [16, 32, 48, 64]) expect(pngSize(`public/favicon-${size}.png`)).toEqual([size, size]);
  expect(pngSize("public/favicon.png")).toEqual([64, 64]);
  expect(pngSize("public/apple-touch-icon.png")).toEqual([180, 180]);
  expect(pngSize("public/images/branding/social-preview.png")).toEqual([1200, 630]);
  expect(pngSize("public/images/branding/logo.png")).toEqual([880, 440]);
});

test("ICO contains intact 16, 32, 48 and 64px entries", () => {
  const ico = readFileSync("public/favicon.ico");
  expect(ico.readUInt16LE(2)).toBe(1);
  expect(ico.readUInt16LE(4)).toBe(4);
  [16, 32, 48, 64].forEach((size, index) => {
    const entry = 6 + index * 16;
    expect(ico[entry]).toBe(size);
    expect(ico[entry + 1]).toBe(size);
    const length = ico.readUInt32LE(entry + 8);
    const offset = ico.readUInt32LE(entry + 12);
    expect(ico.subarray(offset, offset + length)).toEqual(readFileSync(`public/favicon-${size}.png`));
  });
});

test("HTML icon references preserve public base paths and resolve to generated files", () => {
  const html = readFileSync("index.html", "utf8");
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map((match) => match[0])
    .filter((link) => /rel="(?:icon|alternate icon|apple-touch-icon|manifest)"/.test(link));
  expect(links.length).toBeGreaterThanOrEqual(5);
  for (const link of links) {
    const href = /href="([^"]+)"/.exec(link)![1];
    expect(href.startsWith("%BASE_URL%")).toBe(true);
    expect(existsSync(join("public", href.replace("%BASE_URL%", "").split("?")[0]))).toBe(true);
  }
});
