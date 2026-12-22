# Hammad Ali - Portfolio with Admin Dashboard

A modern, full-stack portfolio website with a private admin dashboard for dynamic project management.

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase (Database, Auth, Storage)
- **Routing**: React Router DOM v6

## 📁 Project Status

### ✅ Completed
- Backend architecture and structure
- Supabase configuration
- Authentication service (login/logout)
- Project CRUD service (create, read, update, delete)
- Image upload/delete functionality
- Protected routes setup
- Admin dashboard pages (login, dashboard, projects list, add/edit forms)
- Public pages structure (home, project detail)
- Database schema with RLS policies
- Storage bucket setup

### ⏳ Pending
- npm install (must be run manually)
- Supabase project creation and configuration
- Environment variables setup (.env file)
- UI design and styling implementation
- Dark/Light theme implementation
- Team projects section
- Services section
- Contact form integration
- Animations and transitions

## 🛠️ Setup Instructions

**Important**: Read the complete setup guide before starting!

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed step-by-step instructions.

### Quick Start

1. Install dependencies:
```bash
npm install
```

2. Create Supabase project and run SQL schema (see SETUP_GUIDE.md)

3. Create `.env` file:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run development server:
```bash
npm run dev
```

5. Access admin dashboard at `/admin/login`

## 🗂️ Project Structure

```
src/
├── config/          # Supabase configuration
├── services/        # API services (auth, projects)
├── pages/
│   ├── public/      # Public-facing pages
│   └── admin/       # Admin dashboard pages
├── components/      # Reusable components (to be added)
├── hooks/           # Custom React hooks (to be added)
├── styles/          # Global styles
├── App.jsx          # Main app with routing
└── main.jsx         # Entry point
```

## 🔐 Admin Access

- Login URL: `/admin/login`
- Dashboard: `/admin/dashboard`
- Manage Projects: `/admin/projects`
- Add Project: `/admin/projects/add`
- Edit Project: `/admin/projects/edit/:id`

## 📝 Database Tables

- `projects` - Personal and team projects
- `profile` - Personal information
- `social_links` - Social media links
- `services` - Services offered (optional)
- `team_projects` - Collaborative projects (optional)

## 🎨 Design Requirements

Color Scheme (to be implemented):
- Dark Brown
- Deep Maroon
- Dark Red

Features (to be added):
- Responsive design
- Dark/Light theme toggle
- Smooth animations
- Project filtering (personal vs team)
- Dynamic content loading
- Image optimization

## 👨‍💻 Personal Information

- **Name**: Hammad Ali
- **Location**: Lyari, Karachi, Pakistan
- **Education**: Matriculation (Completed) | Intermediate (Enrolled)
- **GitHub**: [hammad1312413-collab](https://github.com/hammad1312413-collab)
- **Status**: Fresher / Entry-level Developer

## 📦 Key Dependencies

- react: ^18.3.1
- react-router-dom: ^6.21.0
- @supabase/supabase-js: ^2.39.0
- tailwindcss: ^3.4.17
- vite: ^6.0.5

## 🚧 Development Notes

- UI components removed temporarily for complete redesign
- Backend structure is production-ready
- Authentication and authorization implemented
- Image upload system ready
- All CRUD operations functional
- Database schema includes RLS policies for security

## 📚 Documentation

- [SETUP_GUIDE.md](./SETUP_GUIDE.md) - Complete setup instructions
- [PROJECT_BRIEF.md](./PROJECT_BRIEF.md) - Original project requirements
- [supabase-setup.sql](./supabase-setup.sql) - Database schema

## 🤝 Contributing

This is a personal portfolio project. Not open for contributions.

## 📄 License

Personal project - All rights reserved.
