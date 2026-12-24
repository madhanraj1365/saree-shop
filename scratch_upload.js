const { v2: cloudinary } = require('cloudinary');
const fs = require('node:fs');
const path = require('node:path');

const required = ['CLOUDINARY_CLOUD_NAME', 'CLOUDINARY_API_KEY', 'CLOUDINARY_API_SECRET'];

async function main(args) {
  if (!args.length || args.some(arg => !arg.includes('='))) {
    console.error('Usage: node --env-file=.env.local scratch_upload.js public-id=/path/to/image.jpg');
    process.exitCode = 1;
    return;
  }

  const missing = required.filter(name => !process.env[name]);
  if (missing.length) {
    console.error('Missing environment variables: ' + missing.join(', '));
    process.exitCode = 1;
    return;
  }

  const images = args.map(arg => {
    const index = arg.indexOf('=');
    return { name: arg.slice(0, index), file: path.resolve(arg.slice(index + 1)) };
  });

  // Validate all inputs before performing any upload.
  for (const image of images) {
    if (!/^[a-zA-Z0-9_-]+$/.test(image.name) || !fs.existsSync(image.file) || !fs.statSync(image.file).isFile()) {
      console.error('Invalid image argument: ' + image.name);
      process.exitCode = 1;
      return;
    }
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  for (const image of images) {
    try {
      const result = await cloudinary.uploader.upload(image.file, {
        folder: 'saree-shop/pattu',
        public_id: image.name,
        overwrite: false,
      });
      console.log(image.name + ' -> ' + result.secure_url);
    } catch (error) {
      // Do not log full provider responses that may contain sensitive details.
      console.error('Upload failed for ' + image.name + ': ' + (error.http_code || 'provider error'));
      process.exitCode = 1;
    }
  }
}

main(process.argv.slice(2)).catch(() => {
  console.error('Upload failed.');
  process.exitCode = 1;
});
