const fs = require('node:fs');
const path = require('node:path');

const publicDirectory = path.resolve(__dirname, '..', 'public');
const galleryDirectory = path.join(publicDirectory, 'images');
const manifestPath = path.join(publicDirectory, 'gallery-manifest.json');
const imageExtensions = new Set([
  '.avif',
  '.bmp',
  '.gif',
  '.jpeg',
  '.jpg',
  '.png',
  '.svg',
  '.webp',
]);

function collectImages(directory, includeSubdirectories, includeSvg) {
  if (!fs.existsSync(directory)) {
    return [];
  }

  return fs.readdirSync(directory, { withFileTypes: true })
    .sort((left, right) => left.name.localeCompare(right.name, 'pt-BR', { numeric: true }))
    .flatMap((entry) => {
      const filePath = path.join(directory, entry.name);

      if (includeSubdirectories && entry.isDirectory()) {
        return collectImages(filePath, true, includeSvg);
      }

      const extension = path.extname(entry.name).toLowerCase();
      if (!entry.isFile() || !imageExtensions.has(extension) || (!includeSvg && extension === '.svg')) {
        return [];
      }

      const relativePath = path.relative(publicDirectory, filePath);
      const publicPath = relativePath
        .split(path.sep)
        .map((segment) => encodeURIComponent(segment))
        .join('/');

      return [`/${publicPath}`];
    });
}

const imagesInGallery = collectImages(galleryDirectory, true, true);
const existingPublicImages = collectImages(publicDirectory, false, false);
const images = [...new Set([...imagesInGallery, ...existingPublicImages])];

fs.writeFileSync(manifestPath, `${JSON.stringify(images, null, 2)}\n`);
console.log(`Prepared gallery manifest with ${images.length} image(s).`);
