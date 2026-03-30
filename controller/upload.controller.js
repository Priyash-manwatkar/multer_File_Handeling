import { uploadImage } from "../utils/cloudinary.fileUpload.js";

export const uploadFile = async (req, res) => {
  try {
    if (!req.file || !req.file.path) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const uploaded = await uploadImage(req.file.path);

    if (!uploaded) {
      return res.status(500).json({
        success: false,
        message: "Cloudinary upload failed",
      });
    }

    return res.status(200).json({
      success: true,
      message: "File uploaded successfully",
      data: uploaded,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};