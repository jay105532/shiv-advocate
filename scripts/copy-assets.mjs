import { cp, mkdir } from "node:fs/promises";

await mkdir("dist/icons", { recursive: true });
for (const file of ["manifest.webmanifest", "sw.js"]) {
  await cp(file, `dist/${file}`);
}
for (const file of ["icon.svg", "icon-192.png", "icon-512.png"]) {
  await cp(`icons/${file}`, `dist/icons/${file}`);
}
