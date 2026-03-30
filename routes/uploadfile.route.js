import express from 'express';
import { uploadFile } from '../controller/upload.controller.js';
import { upload } from '../middleware/multer.middleware.js';

const router = express.Router();

router.post('/upload', upload.single("image"), uploadFile);

export default router;