import { createClient } from '@supabase/supabase-js'

// Supabase credentials
// IMPORTANT: Replace these with your actual Supabase project credentials
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Check if environment variables are configured
if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('⚠️ Supabase credentials not configured!');
  console.warn('Follow these steps:');
  console.warn('1. Create a .env file in project root');
  console.warn('2. Add: VITE_SUPABASE_URL=your_supabase_url');
  console.warn('3. Add: VITE_SUPABASE_ANON_KEY=your_supabase_anon_key');
  console.warn('4. See SETUP_GUIDE.md for detailed instructions');
}

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Database table names
export const TABLES = {
  PROJECTS: 'projects',
  SERVICES: 'services',
  TEAM_PROJECTS: 'team_projects',
  PROFILE: 'profile',
  SOCIAL_LINKS: 'social_links'
}

// Storage buckets
export const BUCKETS = {
  PROJECTS: 'project-images',
  PROFILE: 'profile-images'
}
