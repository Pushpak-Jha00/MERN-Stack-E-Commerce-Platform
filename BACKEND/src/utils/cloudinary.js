import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

export const uploadImage = (file, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
      },
      (error, result) => {
        if (error) return reject(error);

        resolve(result);
      },
    );

    streamifier.createReadStream(file.buffer).pipe(stream);
  });
};

export const deleteImage = async (publicId) => {
  if (!publicId) return;

  await cloudinary.uploader.destroy(publicId);
};

export const uploadMultipleImages = async (files, folder) => {
  const images = [];

  for (const file of files) {
    const result = await uploadImage(file, folder);

    images.push({
      public_id: result.public_id,
      url: result.secure_url,
    });
  }

  return images;
};
