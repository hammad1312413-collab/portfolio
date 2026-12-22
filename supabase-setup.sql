-- Portfolio Database Schema for Supabase
-- Run this SQL in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('personal', 'team')),
  technologies TEXT[] NOT NULL,
  github_url VARCHAR(500),
  live_url VARCHAR(500),
  image_url VARCHAR(500),
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Profile Table (for personal info)
CREATE TABLE IF NOT EXISTS profile (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  bio TEXT,
  location VARCHAR(255),
  education TEXT,
  avatar_url VARCHAR(500),
  resume_url VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Social Links Table
CREATE TABLE IF NOT EXISTS social_links (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  platform VARCHAR(50) NOT NULL,
  url VARCHAR(500) NOT NULL,
  icon VARCHAR(50),
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Services Table (optional - for future use)
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(50),
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Team Projects Table (optional - separate from personal projects)
CREATE TABLE IF NOT EXISTS team_projects (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  role VARCHAR(100),
  technologies TEXT[] NOT NULL,
  image_url VARCHAR(500),
  url VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = TIMEZONE('utc', NOW());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profile_updated_at BEFORE UPDATE ON profile
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_projects ENABLE ROW LEVEL SECURITY;

-- Public read access for all tables
CREATE POLICY "Public read access for projects" ON projects
  FOR SELECT USING (true);

CREATE POLICY "Public read access for profile" ON profile
  FOR SELECT USING (true);

CREATE POLICY "Public read access for social_links" ON social_links
  FOR SELECT USING (true);

CREATE POLICY "Public read access for services" ON services
  FOR SELECT USING (true);

CREATE POLICY "Public read access for team_projects" ON team_projects
  FOR SELECT USING (true);

-- Admin full access (authenticated users only)
-- Note: You'll need to set up proper authentication rules
-- For now, all authenticated users can modify (you can restrict this later)

CREATE POLICY "Authenticated users can insert projects" ON projects
  FOR INSERT TO authenticated WITH CHECK (true);

CREATE POLICY "Authenticated users can update projects" ON projects
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Authenticated users can delete projects" ON projects
  FOR DELETE TO authenticated USING (true);

CREATE POLICY "Authenticated users can modify profile" ON profile
  FOR ALL TO authenticated USING (true);

CREATE POLICY "Authenticated users can modify social_links" ON social_links
  FOR ALL TO authenticated USING (true);

CREATE POLICY "Authenticated users can modify services" ON services
  FOR ALL TO authenticated USING (true);

CREATE POLICY "Authenticated users can modify team_projects" ON team_projects
  FOR ALL TO authenticated USING (true);

-- Insert default profile data (customize with your info)
INSERT INTO profile (full_name, title, bio, location, education)
VALUES (
  'Hammad Ali',
  'Frontend Developer',
  'Passionate frontend developer specializing in React and modern web technologies. Currently learning and building projects to enhance my skills.',
  'Lyari, Karachi, Pakistan',
  'Matriculation: Completed | Intermediate: Currently Enrolled'
);

-- Insert default social links
INSERT INTO social_links (platform, url, icon, display_order) VALUES
  ('GitHub', 'https://github.com/hammad1312413-collab', 'github', 1),
  ('LinkedIn', 'https://linkedin.com/in/your-profile', 'linkedin', 2);

-- Create Storage Buckets (Run these in Supabase Storage section or via API)
-- Note: Storage bucket creation might need to be done via Supabase Dashboard
-- Go to Storage → Create new bucket → Name: "project-images" → Make it public
-- Go to Storage → Create new bucket → Name: "profile-images" → Make it public

-- Storage policies will be created automatically when you create buckets via dashboard
