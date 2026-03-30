import fs from "fs";
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

export const uploadImage = async (localpath) => {
  if (!localpath) return null;

  try {
    let uploadResult = await cloudinary.uploader.upload(localpath, {
      resource_type: "auto",
    });

    fs.unlinkSync(localpath);
    return uploadResult;

  } catch (error) {
    if (fs.existsSync(localpath)) fs.unlinkSync(localpath);
    return null;
  }
};