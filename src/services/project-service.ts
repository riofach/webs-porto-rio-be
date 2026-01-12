import { supabase, createAuthenticatedClient } from '../config/supabase.js';
import { NotFoundError } from '../utils/app-error.js';

export interface Project {
	id: string;
	title: string;
	description?: string;
	category: 'Web' | 'Mobile' | 'Design';
	image_url?: string;
	tech_stack?: string[];
	demo_url?: string;
	repo_url?: string;
	featured: boolean;
	problem?: string;
	solution?: string;
	created_at: string;
	updated_at: string;
}

export interface CreateProjectInput {
	title: string;
	description?: string;
	problem?: string;
	solution?: string;
	category: 'Web' | 'Mobile' | 'Design';
	image_url?: string;
	tech_stack?: string[];
	demo_url?: string;
	repo_url?: string;
	featured?: boolean;
}

export interface UpdateProjectInput {
	title?: string;
	description?: string;
	problem?: string;
	solution?: string;
	category?: 'Web' | 'Mobile' | 'Design';
	image_url?: string;
	tech_stack?: string[];
	demo_url?: string;
	repo_url?: string;
	featured?: boolean;
}

export class ProjectService {
	// Get all projects (public)
	async getAll(category?: string) {
		let query = supabase.from('projects').select('*').order('created_at', { ascending: false });

		// Apply category filter if provided
		if (category) {
			query = query.eq('category', category);
		}

		const { data, error } = await query;

		if (error) throw error;
		return data as Project[];
	}

	// Get featured projects only (public)
	async getFeatured() {
		const { data, error } = await supabase
			.from('projects')
			.select('*')
			.eq('featured', true)
			.order('created_at', { ascending: false })
			.limit(5);

		if (error) throw error;
		return data as Project[];
	}

	// Get by ID (public)
	async getById(id: string) {
		const { data, error } = await supabase.from('projects').select('*').eq('id', id).single();

		if (error || !data) {
			throw NotFoundError('Project');
		}

		return data as Project;
	}

	// Create project (protected)
	async create(input: CreateProjectInput, token: string) {
		const supabase = createAuthenticatedClient(token);
		const { data, error } = await supabase.from('projects').insert(input).select().single();

		if (error) throw error;
		return data as Project;
	}

	// Update project (protected)
	async update(id: string, input: UpdateProjectInput, token: string) {
		const supabase = createAuthenticatedClient(token);
		const { data, error } = await supabase
			.from('projects')
			.update(input)
			.eq('id', id)
			.select()
			.single();

		if (error || !data) {
			throw NotFoundError('Project');
		}

		return data as Project;
	}

	// Delete project (protected)
	async delete(id: string, token: string) {
		const supabase = createAuthenticatedClient(token);
		const { error } = await supabase.from('projects').delete().eq('id', id);

		if (error) throw error;
	}
}

export const projectService = new ProjectService();
