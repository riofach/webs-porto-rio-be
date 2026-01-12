import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth-middleware.js';
import { uploadMiddleware } from '../middlewares/upload-middleware.js';
import { projectController } from '../controllers/project-controller.js';
import { uploadController } from '../controllers/upload-controller.js';

const router = Router();

// ===== Test Endpoints =====
router.get('/public/ping', (req, res) => {
	res.json({
		success: true,
		message: 'Public endpoint accessible',
		data: { timestamp: new Date().toISOString() },
	});
});

router.get('/protected/me', authMiddleware, (req, res) => {
	res.json({
		success: true,
		message: 'Authentication successful',
		data: {
			user: req.user,
			timestamp: new Date().toISOString(),
		},
	});
});

// ===== Upload Route =====
router.post(
	'/upload',
	authMiddleware,
	uploadMiddleware.single('image'),
	uploadController.uploadImage.bind(uploadController)
);

// ===== Projects CRUD Routes =====
// Public routes
router.get('/projects', projectController.getAll.bind(projectController));
router.get('/projects/featured', projectController.getFeatured.bind(projectController));
router.get('/projects/:id', projectController.getById.bind(projectController));

// Protected routes (require authentication)
router.post('/projects', authMiddleware, projectController.create.bind(projectController));
router.put('/projects/:id', authMiddleware, projectController.update.bind(projectController));
router.delete('/projects/:id', authMiddleware, projectController.delete.bind(projectController));

export default router;
