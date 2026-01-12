import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { projectService } from '../services/project-service.js';
import { ValidationError } from '../utils/app-error.js';

// Validation schemas
const createProjectSchema = z.object({
	title: z.string().min(1, 'Title is required').max(200),
	description: z.string().optional(),
	problem: z.string().optional(),
	solution: z.string().optional(),
	category: z.enum(['Web', 'Mobile', 'Design']),
	image_url: z.string().url().optional(),
	tech_stack: z.array(z.string()).optional(),
	demo_url: z.string().url().optional(),
	repo_url: z.string().url().optional(),
	featured: z.boolean().optional(),
});

const updateProjectSchema = z.object({
	title: z.string().min(1).max(200).optional(),
	description: z.string().optional(),
	problem: z.string().optional(),
	solution: z.string().optional(),
	category: z.enum(['Web', 'Mobile', 'Design']).optional(),
	image_url: z.string().url().optional(),
	tech_stack: z.array(z.string()).optional(),
	demo_url: z.string().url().optional(),
	repo_url: z.string().url().optional(),
	featured: z.boolean().optional(),
});

export class ProjectController {
	// GET /api/v1/projects - Get all projects
	async getAll(req: Request, res: Response, next: NextFunction) {
		try {
			const category = req.query.category as string | undefined;
			const projects = await projectService.getAll(category);
			res.json({
				success: true,
				data: projects,
			});
		} catch (error) {
			next(error);
		}
	}

	// GET /api/v1/projects/featured - Get featured projects
	async getFeatured(req: Request, res: Response, next: NextFunction) {
		try {
			const projects = await projectService.getFeatured();
			res.json({
				success: true,
				data: projects,
			});
		} catch (error) {
			next(error);
		}
	}

	// GET /api/v1/projects/:id - Get single project
	async getById(req: Request, res: Response, next: NextFunction) {
		try {
			const id = req.params.id;
			if (!id) throw new Error('Project ID is required');
			
			const project = await projectService.getById(id);
			res.json({
				success: true,
				data: project,
			});
		} catch (error) {
			next(error);
		}
	}

	// POST /api/v1/projects - Create project (protected)
	async create(req: Request, res: Response, next: NextFunction) {
		try {
			const parsed = createProjectSchema.safeParse(req.body);
			if (!parsed.success) {
				const errorMessage = parsed.error.issues?.[0]?.message || 'Validation failed';
				throw ValidationError(errorMessage);
			}

			const token = req.headers.authorization?.split(' ')[1];
			if (!token) throw new Error('No authorization token found');

			const project = await projectService.create(parsed.data, token);
			res.status(201).json({
				success: true,
				message: 'Project created successfully',
				data: project,
			});
		} catch (error) {
			next(error);
		}
	}

	// PUT /api/v1/projects/:id - Update project (protected)
	async update(req: Request, res: Response, next: NextFunction) {
		try {
			const id = req.params.id;
			if (!id) throw new Error('Project ID is required');
			
			const parsed = updateProjectSchema.safeParse(req.body);
			if (!parsed.success) {
				const errorMessage = parsed.error.issues?.[0]?.message || 'Validation failed';
				throw ValidationError(errorMessage);
			}

			const token = req.headers.authorization?.split(' ')[1];
			if (!token) throw new Error('No authorization token found');

			const project = await projectService.update(id, parsed.data, token);
			res.json({
				success: true,
				message: 'Project updated successfully',
				data: project,
			});
		} catch (error) {
			next(error);
		}
	}

	// DELETE /api/v1/projects/:id - Delete project (protected)
	async delete(req: Request, res: Response, next: NextFunction) {
		try {
			const id = req.params.id;
			if (!id) throw new Error('Project ID is required');
			
			const token = req.headers.authorization?.split(' ')[1];
			if (!token) throw new Error('No authorization token found');

			await projectService.delete(id, token);
			res.json({
				success: true,
				message: 'Project deleted successfully',
			});
		} catch (error) {
			next(error);
		}
	}
}

export const projectController = new ProjectController();
