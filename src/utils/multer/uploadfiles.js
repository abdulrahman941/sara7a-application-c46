import multer, { memoryStorage } from "multer";

export const allowedMimeType = {
  imageMimeTypes: [
    "image/jpg",
    "image/jpeg",       // JPEG images
    "image/png",        // PNG images
    "image/gif",        // GIF images
    "image/webp",       // WebP images
    "image/svg+xml",    // SVG vector images
    "image/bmp",        // Bitmap images
    "image/tiff",       // TIFF images
    "image/x-icon",     // ICO icons
    "image/heif",       // HEIF/HEIC images
    "image/avif"        // AVIF images
  ],
  extendedPdfMimeTypes: [
    "application/pdf",
    "application/x-pdf",
    "application/acrobat",
    "application/vnd.pdf",
    "text/pdf",
  ],
  videoMimeType: [
    "video/mp4",
    "video/webm",
    "video/ogg",
    "video/3gpp",
    "video/x-msvideo",
    "video/mpeg",
    "video/mp4v-es",
    "video/h264",
    "video/h265",
    "video/avi",
    "video/quicktime",
    "video/matroska",
    "video/jpeg",
    "video/VP8",
    "video/VP9",
    "video/vnd.mpegurl",
    "video/vivo",
    "video/x-sgi-movie",
    "video/x-mpeg"
  ]
};

export const uploadFile = ({
  fileSize = 5 * 1024 * 1024, // 5MB افتراضيًا (كان 100KB في كودك)
  fileValidation = allowedMimeType.imageMimeTypes
} = {}) => {
  const storage = memoryStorage();

  return multer({
    storage,
    limits: {
      fileSize,
    },
    fileFilter: (req, file, cb) => {
      if (!fileValidation.includes(file.mimetype)) {
        return cb(new Error("not allowed file"), false);
      }
      cb(null, true);
    }
  });
};

