import multer from 'multer';
import type { Request } from 'express';
import { ValidationError } from '../utils/app-error.js';

// Multer configuration - Memory Storage (ephemeral file system)
const storage = multer.memoryStorage();

// File filter - Accept only images
const fileFilter = (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
	const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];

	if (allowedMimes.includes(file.mimetype)) {
		cb(null, true);
	} else {
		cb(ValidationError('Only JPEG, PNG, and WebP images are allowed'));
	}
};

// Multer instance with 2MB limit
export const uploadMiddleware = multer({
	storage,
	fileFilter,
	limits: {
		fileSize: 2 * 1024 * 1024, // 2MB max
	},
});
