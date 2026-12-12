import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = 'android/app/src/main/res';
const densities = {
  mdpi: { icon: 48, adaptive: 108 },
  hdpi: { icon: 72, adaptive: 162 },
  xhdpi: { icon: 96, adaptive: 216 },
  xxhdpi: { icon: 144, adaptive: 324 },
  xxxhdpi: { icon: 192, adaptive: 432 },
};

for (const [density, sizes] of Object.entries(densities)) {
  const dir = path.join(root, `mipmap-${density}`);
  await fs.mkdir(dir, { recursive: true });
  await sharp('public/app-icon.svg').resize(sizes.icon, sizes.icon).png().toFile(path.join(dir, 'ic_launcher.png'));
  await sharp('public/app-icon.svg').resize(sizes.icon, sizes.icon).png().toFile(path.join(dir, 'ic_launcher_round.png'));
  await sharp('public/app-icon-foreground.svg').resize(sizes.adaptive, sizes.adaptive).png().toFile(path.join(dir, 'ic_launcher_foreground.png'));
}
const adaptiveDir = path.join(root, 'mipmap-anydpi-v26');
await fs.mkdir(adaptiveDir, { recursive: true });
const adaptive = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>
</adaptive-icon>`;
await fs.writeFile(path.join(adaptiveDir, 'ic_launcher.xml'), adaptive);
await fs.writeFile(path.join(adaptiveDir, 'ic_launcher_round.xml'), adaptive);
const valuesDir = path.join(root, 'values');
await fs.mkdir(valuesDir, { recursive: true });
await fs.writeFile(path.join(valuesDir, 'ic_launcher_background.xml'), `<?xml version="1.0" encoding="utf-8"?>
<resources><color name="ic_launcher_background">#053045</color></resources>`);
console.log('Generated SplavAI Android launcher icons.');
