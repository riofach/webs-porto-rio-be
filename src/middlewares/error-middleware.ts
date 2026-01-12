import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/app-error.js';

export function errorMiddleware(
	err: Error | AppError,
	req: Request,
	res: Response,
	next: NextFunction
) {
	// Log error for debugging
	console.error('❌ Error:', err);

	// Handle AppError instances
	if (err instanceof AppError) {
		return res.status(err.statusCode).json(err.toJSON());
	}

	// Handle unknown errors
	return res.status(500).json({
		success: false,
		error: {
			code: 'INTERNAL_ERROR',
			details: 'An unexpected error occurred',
			hint: process.env.NODE_ENV === 'development' ? err.message : undefined,
		},
	});
}
