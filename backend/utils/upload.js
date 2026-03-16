const multer = require('multer');
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

const uploadDir = path.join(__dirname, '..', '..', 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname.replace(/\s+/g, '-')}`)
});

const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

const compressImages = async (req, _res, next) => {
  if (!req.files?.length) return next();
  await Promise.all(req.files.map(async file => {
    const out = `${file.path}.webp`;
    await sharp(file.path).resize(1600).webp({ quality: 80 }).toFile(out);
    fs.unlinkSync(file.path);
    file.filename = path.basename(out);
  }));
  next();
};

module.exports = { upload, compressImages };
