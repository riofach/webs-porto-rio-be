import type { Request, Response, NextFunction } from 'express';
import { uploadService } from '../services/upload-service.js';
import { ValidationError } from '../utils/app-error.js';

export class UploadController {
	// POST /api/v1/upload - Upload image
	async uploadImage(req: Request, res: Response, next: NextFunction) {
		try {
			if (!req.file) {
				throw ValidationError('No file uploaded');
			}

			// Extract JWT token from Authorization header
			const authHeader = req.headers.authorization;
			if (!authHeader || !authHeader.startsWith('Bearer ')) {
				throw ValidationError('Authentication required');
			}
			const token = authHeader.substring(7);

			const imageUrl = await uploadService.uploadImage(req.file, token);

			res.json({
				success: true,
				message: 'Image uploaded successfully',
				data: {
					url: imageUrl,
				},
			});
		} catch (error) {
			next(error);
		}
	}
}

export const uploadController = new UploadController();
