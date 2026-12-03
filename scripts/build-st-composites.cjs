// Reproduce ST's single technical image from original product photos and the
// floor illustration supplied in Greta's screenshot on 03.12.2026.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const sharp = require('sharp');
const root = path.resolve(__dirname, '../st');
const products = vm.runInNewContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8') + ';ST_DATA');

async function embed(file) {
  return 'data:image/png;base64,' + (await sharp(path.join(root, file)).png().toBuffer()).toString('base64');
}

async function build() {
  const floor = await embed('assets/st-bodendetail-greta.png');
  const output = path.join(root, 'assets/technical-composites');
  fs.mkdirSync(output, {recursive: true});
  const sources = new Set(products.flatMap(p => p.variants.map(v => v.image)));
  for (const source of sources) {
    const front = await embed(source);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="510" height="390" viewBox="0 0 510 390">
      <rect width="510" height="390" fill="white"/>
      <image xlink:href="${front}" x="-5" y="-15" width="445" height="350"/>
      <circle cx="378" cy="273" r="109" fill="white"/>
      <image xlink:href="${floor}" x="270" y="165" width="216" height="216"/>
      <circle cx="378" cy="273" r="109" fill="none" stroke="#084686" stroke-width="5"/>
    </svg>`;
    await sharp(Buffer.from(svg)).webp({quality: 92}).toFile(path.join(output, path.basename(source)));
  }
  console.log(`${sources.size} ST technical compositions built`);
}
build().catch(error => {console.error(error);process.exitCode = 1;});
