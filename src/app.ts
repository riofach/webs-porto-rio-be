import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env.js';
import { errorMiddleware } from './middlewares/error-middleware.js';
import apiRoutes from './routes/api-routes.js';

const app = express();

// Middlewares
app.use(helmet());
app.use(
	cors({
		origin: env.CORS_ORIGIN.split(',').map((origin) => origin.trim()),
	})
);
app.use(morgan('dev'));
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
	res.json({ success: true, message: 'Backend is running!' });
});

// API Routes
app.use('/api/v1', apiRoutes);

// Global error handler (must be last)
app.use(errorMiddleware);

// Start server
app.listen(env.PORT, () => {
	console.log(`✅ Server running on http://localhost:${env.PORT}`);
	console.log(
		`Allowed Origins:`,
		env.CORS_ORIGIN.split(',').map((origin) => origin.trim())
	);
	console.log(`📡 API: http://localhost:${env.PORT}/api/v1`);
});

export default app;
