import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const publicDir = './public';
const imagesDir = './public/images';

async function compressImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!['.png', '.jpg', '.jpeg'].includes(ext)) return;

  const stat = fs.statSync(filePath);
  const sizeKbBefore = Math.round(stat.size / 1024);
  const webpPath = filePath.substring(0, filePath.lastIndexOf('.')) + '.webp';

  const buffer = fs.readFileSync(filePath);
  
  // Create WebP version
  const webpBuffer = await sharp(buffer)
    .webp({ quality: 80, effort: 6 })
    .toBuffer();
  fs.writeFileSync(webpPath, webpBuffer);
  const webpSizeKb = Math.round(webpBuffer.length / 1024);

  if (ext === '.png') {
    const compressedBuffer = await sharp(buffer)
      .png({ quality: 75, compressionLevel: 9, palette: true })
      .toBuffer();
    fs.writeFileSync(filePath, compressedBuffer);
    const sizeKbAfter = Math.round(compressedBuffer.length / 1024);
    console.log(`Compressed ${filePath}: ${sizeKbBefore}KB -> ${sizeKbAfter}KB (WebP: ${webpSizeKb}KB)`);
  } else if (ext === '.jpg' || ext === '.jpeg') {
    const compressedBuffer = await sharp(buffer)
      .jpeg({ quality: 75, mozjpeg: true })
      .toBuffer();
    fs.writeFileSync(filePath, compressedBuffer);
    const sizeKbAfter = Math.round(compressedBuffer.length / 1024);
    console.log(`Compressed ${filePath}: ${sizeKbBefore}KB -> ${sizeKbAfter}KB (WebP: ${webpSizeKb}KB)`);
  }
}

async function run() {
  const publicFiles = fs.readdirSync(publicDir).map(f => path.join(publicDir, f));
  const imageFiles = fs.existsSync(imagesDir) ? fs.readdirSync(imagesDir).map(f => path.join(imagesDir, f)) : [];

  for (const file of [...publicFiles, ...imageFiles]) {
    if (fs.statSync(file).isFile()) {
      await compressImage(file);
    }
  }
}

run().catch(console.error);
