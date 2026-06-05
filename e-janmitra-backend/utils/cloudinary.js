import dotenv from "dotenv";
dotenv.config();


import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";

// Configure cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

console.log("Cloud Name:", process.env.CLOUDINARY_CLOUD_NAME);
console.log("API Key:", process.env.CLOUDINARY_API_KEY);
console.log("API Secret:", process.env.CLOUDINARY_API_SECRET);

// Upload file
const uploadToCloudinary = async (localFilePath) => {
  try {

    if (!localFilePath) {
      return null;
    }

    const absolutePath = path.resolve(localFilePath);

    console.log("☁️ Uploading to Cloudinary:", absolutePath);

    const response = await cloudinary.uploader.upload(absolutePath, {
      resource_type: "image",
      folder: "complaints"
    });

    console.log("✅ File uploaded:", response.secure_url);

    // delete local file after upload
    if (fs.existsSync(absolutePath)) {
      fs.unlinkSync(absolutePath);
    }

    return response;

  } catch (error) {

    console.error("❌ Cloudinary upload error:", error.message);

    if (localFilePath && fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }

    return null;
  }
};

// Delete file
const deleteFromCloudinary = async (public_id) => {
  try {
    const result = await cloudinary.uploader.destroy(public_id);
    return result;
  } catch (error) {
    console.error("❌ Error deleting from Cloudinary:", error);
    throw error;
  }
};

export { uploadToCloudinary, deleteFromCloudinary };