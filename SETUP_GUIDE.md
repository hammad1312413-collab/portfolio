# Portfolio Setup Guide

This guide will help you set up your portfolio with Supabase backend and admin dashboard.

## Prerequisites

- Node.js installed (v16 or higher)
- A Supabase account (free tier is sufficient)
- Git installed

## Step 1: Install Dependencies

Open your terminal in the project directory and run:

```powershell
npm install
```

This will install all required packages including:
- React Router DOM
- Supabase JS Client
- Vite
- Tailwind CSS

## Step 2: Set Up Supabase Project

### 2.1 Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create a free account
3. Click "New Project"
4. Fill in:
   - **Name**: My Portfolio (or any name you prefer)
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Select the closest region to you
5. Click "Create new project" and wait 2-3 minutes

### 2.2 Set Up Database Tables

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click "New Query"
3. Copy the entire contents of `supabase-setup.sql` file
4. Paste it into the SQL editor
5. Click "Run" to execute the SQL
6. You should see success messages for all tables created

### 2.3 Create Storage Buckets

1. Go to **Storage** in the left sidebar
2. Click "Create a new bucket"
3. Create first bucket:
   - **Name**: `project-images`
   - **Public bucket**: ✓ (checked)
   - Click "Create bucket"
4. Create second bucket:
   - **Name**: `profile-images`
   - **Public bucket**: ✓ (checked)
   - Click "Create bucket"

### 2.4 Set Up Authentication

1. Go to **Authentication** → **Providers** in the left sidebar
2. Enable "Email" provider (should be enabled by default)
3. Go to **Authentication** → **Users**
4. Click "Add user" → "Create new user"
5. Fill in:
   - **Email**: your-admin@example.com (your email)
   - **Password**: Choose a strong password (save it!)
   - **Auto Confirm User**: ✓ (checked)
6. Click "Create user"

**Important**: Save your admin email and password - you'll use these to login to `/admin/login`

### 2.5 Get Your Supabase Credentials

1. Go to **Project Settings** (gear icon in sidebar)
2. Click on **API** in the left menu
3. You'll see two important values:
   - **Project URL** (looks like: `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon public** key (long string under "Project API keys")
4. Copy both values - you'll need them next

## Step 3: Configure Environment Variables

1. In your project root, you'll see a file `.env.example`
2. Create a new file called `.env` (without .example)
3. Copy this template and fill in your Supabase credentials:

```env
VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

4. Replace:
   - `https://xxxxxxxxxxxxx.supabase.co` with your Project URL
   - `your_anon_key_here` with your anon public key

**Important**: Never commit the `.env` file to Git (it's already in .gitignore)

## Step 4: Update Profile Information

1. Go to Supabase dashboard → **Table Editor**
2. Select the **profile** table
3. Click on the row to edit it
4. Update with your real information:
   - **full_name**: Your name
   - **title**: Your professional title
   - **bio**: Brief description about yourself
   - **location**: Your location
   - **education**: Your education details
5. Click "Save"

## Step 5: Update Social Links

1. In **Table Editor**, select **social_links** table
2. Update the GitHub URL with your username
3. Update or remove the LinkedIn URL
4. Add more social links if needed by clicking "Insert row"

## Step 6: Run the Development Server

```powershell
npm run dev
```

The server should start on `http://localhost:5173` (or another port if 5173 is busy)

## Step 7: Access Your Portfolio

### Public Website
- Open `http://localhost:5173` in your browser
- You'll see the homepage (currently just placeholders - UI design comes later)

### Admin Dashboard
1. Navigate to `http://localhost:5173/admin/login`
2. Login with the email and password you created in Step 2.4
3. After successful login, you'll be redirected to the admin dashboard
4. From here you can:
   - View all projects
   - Add new projects
   - Edit existing projects
   - Delete projects
   - Upload project images

## Project Structure

```
My-Portfolio/
├── src/
│   ├── config/
│   │   └── supabase.js          # Supabase client configuration
│   ├── services/
│   │   ├── authService.js       # Authentication functions
│   │   └── projectService.js    # Project CRUD operations
│   ├── pages/
│   │   ├── public/
│   │   │   ├── Home.jsx         # Public homepage
│   │   │   └── ProjectDetail.jsx # Individual project page
│   │   └── admin/
│   │       ├── AdminLogin.jsx   # Admin login page
│   │       ├── AdminDashboard.jsx # Admin dashboard
│   │       ├── AdminProjects.jsx # Projects list
│   │       ├── AddProject.jsx   # Add new project
│   │       └── EditProject.jsx  # Edit existing project
│   ├── App.jsx                  # Main app with routing
│   └── main.jsx                 # App entry point
├── .env                         # Environment variables (you create this)
├── .env.example                 # Environment template
├── supabase-setup.sql           # Database schema
└── SETUP_GUIDE.md               # This file
```

## Common Issues & Solutions

### Issue: "npm install" is too slow or timing out
**Solution**: This is normal on slower connections. Run it manually in PowerShell and let it complete (may take 5-10 minutes).

### Issue: "Invalid API key" error
**Solution**: 
- Double-check your `.env` file has the correct Supabase URL and key
- Make sure there are no extra spaces or quotes
- Restart the dev server after changing `.env`

### Issue: "Failed to fetch" or connection errors
**Solution**:
- Check your internet connection
- Verify your Supabase project is active (not paused)
- Check if you're using the correct Supabase URL

### Issue: Can't login to admin
**Solution**:
- Verify you created a user in Supabase Authentication
- Make sure "Auto Confirm User" was checked
- Check the email/password are correct
- Try resetting the user password in Supabase dashboard

### Issue: Can't upload images
**Solution**:
- Verify storage buckets are created and set to PUBLIC
- Check bucket names match exactly: `project-images` and `profile-images`
- Make sure your Supabase anon key has storage permissions

## Next Steps

Now that your backend is set up:

1. ✅ Backend structure is complete
2. ✅ Database is configured
3. ✅ Authentication is working
4. ✅ Admin dashboard is functional
5. ⏳ **Next**: Design and implement the UI for public pages
6. ⏳ **Next**: Add styling and animations
7. ⏳ **Next**: Implement dark/light theme
8. ⏳ **Next**: Add team projects section
9. ⏳ **Next**: Add services section

## Testing Your Setup

### Test 1: Admin Login
1. Go to `/admin/login`
2. Login with your admin credentials
3. You should be redirected to dashboard

### Test 2: Add a Project
1. From dashboard, click "Add New Project"
2. Fill in all details
3. Upload an image (optional)
4. Click "Create Project"
5. You should see success message

### Test 3: View Projects
1. Go back to home page
2. Projects should load from database
3. Click on a project to view details

## Support

If you encounter issues not covered in this guide:
1. Check the browser console for error messages
2. Check Supabase logs in the dashboard
3. Verify all steps were completed correctly
4. Make sure all environment variables are set

## Security Notes

- Never share your `.env` file
- Never commit `.env` to Git
- Keep your Supabase password secure
- Change default passwords before deploying to production
- Consider adding proper role-based access control before going live

---

**Current Status**: Backend and admin dashboard complete. Ready for UI design and implementation.
