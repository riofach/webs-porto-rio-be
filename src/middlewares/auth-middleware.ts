import type { Request, Response, NextFunction } from 'express';
import { verifyAuthToken } from '../config/supabase.js';
import { UnauthorizedError } from '../utils/app-error.js';

// Extend Express Request type to include user
declare global {
	namespace Express {
		interface Request {
			user?: {
				id: string;
				email?: string;
			};
		}
	}
}

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
	try {
		const authHeader = req.headers.authorization;

		if (!authHeader || !authHeader.startsWith('Bearer ')) {
			throw UnauthorizedError('Missing or invalid authorization header');
		}

		const token = authHeader.substring(7); // Remove "Bearer " prefix
		const user = await verifyAuthToken(token);

		if (!user) {
			throw UnauthorizedError('Invalid or expired token');
		}

		// Attach user to request object
		req.user = {
			id: user.id,
			email: user.email,
		};

		next();
	} catch (error) {
		next(error);
	}
}
