import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

function wrap(size) {
  const rx = Math.round(size * 0.12);
  const tx = size * 0.12;
  const ty = size * 0.14;
  const sx = (size * 0.76) / 130;
  const sy = (size * 0.72) / 122.42;
  return Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${rx}" fill="#07131C"/>
  <g transform="translate(${tx},${ty}) scale(${sx},${sy})">
    <path fill="none" stroke="#B8924A" stroke-width="9" d="m75.5,5.21l48,28v56l-48,28-48-28v-56L75.5,5.21Z"/>
    <circle fill="#B8924A" cx="5.5" cy="61.21" r="5.5"/>
    <path fill="none" stroke="#B8924A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="m5.5,61.21h36l10-28,10,60,10-52,10,40,10-20h20"/>
  </g>
</svg>`);
}

const svgIcon = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="8" fill="#07131C"/>
  <g transform="translate(7.5,8.5) scale(0.38)">
    <path fill="none" stroke="#B8924A" stroke-width="9" d="m75.5,5.21l48,28v56l-48,28-48-28v-56L75.5,5.21Z"/>
    <circle fill="#B8924A" cx="5.5" cy="61.21" r="5.5"/>
    <path fill="none" stroke="#B8924A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="m5.5,61.21h36l10-28,10,60,10-52,10,40,10-20h20"/>
  </g>
</svg>`;

async function main() {
  await sharp(wrap(32)).png().toFile(path.join(root, "public/favicon-32x32.png"));
  await sharp(wrap(16)).png().toFile(path.join(root, "public/favicon-16x16.png"));
  await sharp(wrap(180)).png().toFile(path.join(root, "public/apple-touch-icon.png"));
  await sharp(wrap(192)).png().toFile(path.join(root, "public/android-chrome-192x192.png"));
  await sharp(wrap(512)).png().toFile(path.join(root, "public/android-chrome-512x512.png"));
  await sharp(wrap(32)).png().toFile(path.join(root, "app/icon.png"));
  await sharp(wrap(180)).png().toFile(path.join(root, "app/apple-icon.png"));
  // Browsers requesting /favicon.ico — PNG bytes named .ico is widely accepted; keep simple.
  await sharp(wrap(48)).png().toFile(path.join(root, "public/favicon.ico"));
  fs.writeFileSync(path.join(root, "app/icon.svg"), svgIcon);
  fs.writeFileSync(
    path.join(root, "public/site.webmanifest"),
    JSON.stringify(
      {
        name: "Wellness Tech",
        short_name: "Wellness Tech",
        icons: [
          { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
        ],
        theme_color: "#07131C",
        background_color: "#07131C",
        display: "standalone",
      },
      null,
      2,
    ),
  );
  console.log("favicon assets written");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
