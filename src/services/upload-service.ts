import { createAuthenticatedClient, supabase } from '../config/supabase.js';
import { AppError } from '../utils/app-error.js';

export class UploadService {
	private bucketName = 'project-images'; // Supabase Storage bucket name

	/**
	 * Upload image buffer to Supabase Storage
	 * @param file - Multer file object (memoryStorage)
	 * @param token - JWT token for authenticated upload
	 * @returns Public URL of uploaded image
	 */
	async uploadImage(file: Express.Multer.File, token: string): Promise<string> {
		// Create authenticated client
		const supabase = createAuthenticatedClient(token);

		// Generate unique filename
		const fileExt = file.originalname.split('.').pop();
		const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
		const filePath = `uploads/${fileName}`;

		// Upload to Supabase Storage
		const { data, error } = await supabase.storage
			.from(this.bucketName)
			.upload(filePath, file.buffer, {
				contentType: file.mimetype,
				cacheControl: '3600',
				upsert: false,
			});

		if (error) {
			throw new AppError(500, `Failed to upload image: ${error.message}`, 'UPLOAD_ERROR');
		}

		// Get public URL
		const { data: urlData } = supabase.storage.from(this.bucketName).getPublicUrl(data.path);

		return urlData.publicUrl;
	}

	/**
	 * Delete image from Supabase Storage by URL
	 * @param imageUrl - Public URL of the image
	 */
	async deleteImage(imageUrl: string): Promise<void> {
		// Extract file path from URL
		const urlObj = new URL(imageUrl);
		const pathParts = urlObj.pathname.split('/');
		const filePath = pathParts.slice(pathParts.indexOf('uploads')).join('/');

		const { error } = await supabase.storage.from(this.bucketName).remove([filePath]);

		if (error) {
			console.error('Failed to delete image:', error);
			// Don't throw error on delete failure (non-critical)
		}
	}
}

export const uploadService = new UploadService();
