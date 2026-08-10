import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';
import config from '../config/index.js';
import { AppError } from '../middleware/errorHandler.js';

// Configure cloudinary
cloudinary.config({
  cloud_name: config.cloudinary.cloudName,
  api_key: config.cloudinary.apiKey,
  api_secret: config.cloudinary.apiSecret,
});

// Use memory storage so files are handled as buffers
const storage = multer.memoryStorage();

const fileFilter = (_req, file, cb) => {
  const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml', 'application/pdf'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new AppError(`File type ${file.mimetype} not allowed. Allowed: JPEG, PNG, WebP, GIF, SVG, PDF`, 400), false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
});

/**
 * Upload buffer to Cloudinary.
 * @param {Buffer} buffer - File buffer
 * @param {string} folder - Cloudinary folder
 * @param {Object} options - Additional Cloudinary options
 */
export const uploadToCloudinary = (buffer, folder = 'stratix-alliance', options = {}) => {
  if (!config.cloudinary.apiKey || config.cloudinary.apiKey === 'your_api_key') {
    console.warn('Cloudinary credentials missing or default. Returning mock upload URL.');
    return Promise.resolve({
      secure_url: `https://via.placeholder.com/800x1100.png?text=Mock+Upload`,
      public_id: `mock_${Date.now()}`,
      width: 800,
      height: 1100,
      format: 'pdf',
      bytes: buffer.length,
    });
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'auto',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
        ...options,
      },
      (error, result) => {
        if (error) return reject(new AppError(`Upload failed: ${error.message}`, 500));
        resolve(result);
      }
    );
    uploadStream.end(buffer);
  });
};

/**
 * Delete file from Cloudinary by public_id.
 */
export const deleteFromCloudinary = async (publicId) => {
  if (!publicId) return null;
  return cloudinary.uploader.destroy(publicId);
};

/**
 * Express middleware: upload single file and attach result to req.uploadedFile
 */
export const handleSingleUpload = (fieldName = 'image', folder = 'stratix-alliance') => [
  upload.single(fieldName),
  async (req, res, next) => {
    if (!req.file) return next();
    try {
      const result = await uploadToCloudinary(req.file.buffer, folder);
      req.uploadedFile = {
        url: result.secure_url,
        publicId: result.public_id,
        width: result.width,
        height: result.height,
        format: result.format,
        size: result.bytes,
      };
      next();
    } catch (error) {
      next(error);
    }
  },
];

export default { upload, uploadToCloudinary, deleteFromCloudinary, handleSingleUpload };
