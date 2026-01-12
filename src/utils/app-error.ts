export class AppError extends Error {
	constructor(
		public statusCode: number,
		public message: string,
		public code: string = 'INTERNAL_ERROR',
		public hint?: string
	) {
		super(message);
		this.name = 'AppError';
		Error.captureStackTrace(this, this.constructor);
	}

	toJSON() {
		return {
			success: false,
			error: {
				code: this.code,
				details: this.message,
				hint: this.hint,
			},
		};
	}
}

// Helper factory functions
export const UnauthorizedError = (message = 'Unauthorized') =>
	new AppError(401, message, 'UNAUTHORIZED', 'Please provide valid authentication token');

export const ForbiddenError = (message = 'Forbidden') =>
	new AppError(403, message, 'FORBIDDEN', 'You do not have permission to access this resource');

export const NotFoundError = (resource: string) =>
	new AppError(404, `${resource} not found`, 'NOT_FOUND');

export const ValidationError = (message: string) =>
	new AppError(400, message, 'VALIDATION_ERROR', 'Check your input data');
