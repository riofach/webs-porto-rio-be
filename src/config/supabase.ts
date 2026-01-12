import { createClient } from '@supabase/supabase-js';
import { env } from './env.js';

// Singleton Supabase Client
export const supabase = createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
	auth: {
		autoRefreshToken: false,
		persistSession: false,
	},
});

export const createAuthenticatedClient = (token: string) => {
	return createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
		global: {
			headers: {
				Authorization: `Bearer ${token}`,
			},
		},
		auth: {
			autoRefreshToken: false,
			persistSession: false,
		},
	});
};

// Helper untuk verifikasi JWT token
export async function verifyAuthToken(token: string) {
	const { data, error } = await supabase.auth.getUser(token);

	if (error || !data.user) {
		return null;
	}

	return data.user;
}
