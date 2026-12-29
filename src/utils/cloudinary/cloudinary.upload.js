import path from "path"
import cloudinary from "./cloudinary.config.js"

const sanitizeFileName = (originalname = "file") => {
  const baseName = path.parse(originalname).name
  return baseName
    .replace(/[^a-zA-Z0-9_-]/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "") || "file"
}

export const uploadToCloudinary = (file, folder = "uploads", options = {}) => {
  return new Promise((resolve, reject) => {
    if (!file || !file.buffer) {
      return reject(new Error("Invalid file: missing file buffer"))
    }

    const cleanName = sanitizeFileName(file.originalname)
    const publicId = `${Date.now()}_${cleanName}`

    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "auto", // صور، فيديو، PDF، ملفات أخرى
        public_id: publicId,
        ...options,
      },
      (error, result) => {
        if (error) return reject(error)
        if (!result) return reject(new Error("Cloudinary upload returned empty result"))
        resolve(result)
      }
    )

    stream.end(file.buffer)
  })
}

export const deleteFromCloudinary = (publicId, resourceType = "image") => {
  if (!publicId) {
    return Promise.reject(new Error("publicId is required to delete from Cloudinary"))
  }

  return cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
    invalidate: true, // يمسح الكاش في CDN فورًا
  })
}


// import cloudinary from "./cloudinary.config.js"

// export const uploadToCloudinary = (file, folder = "uploads") => {
//   return new Promise((resolve, reject) => {
//     const stream = cloudinary.uploader.upload_stream(
//       {
//         folder,
//         resource_type: "auto", // يشتغل مع صور، فيديو، PDF
//         public_id: `${Date.now()}_${file.originalname.split(".")[0]}`,
//       },
//       (error, result) => (error ? reject(error) : resolve(result))
//     )
//     stream.end(file.buffer)
//   })
// }

// export const deleteFromCloudinary = (public_id, resource_type = "image") =>
//   cloudinary.uploader.destroy(public_id, { resource_type })