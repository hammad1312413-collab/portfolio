# Admin Dashboard User Guide

A quick guide on how to use your portfolio admin dashboard.

## 🔐 Logging In

1. Navigate to: `http://your-domain.com/admin/login`
2. Enter your admin email and password
3. Click "Sign In"
4. You'll be redirected to the dashboard

**Note**: If you get logged out, you'll need to login again. The session persists until you explicitly logout or clear browser data.

## 📊 Dashboard Overview

After logging in, you'll see:
- **Total Projects**: Count of all projects in database
- **Featured Projects**: Count of projects marked as featured
- **Quick Actions**: Buttons to manage projects or add new ones

## 📝 Managing Projects

### View All Projects

1. From dashboard, click "Manage Projects" or navigate to `/admin/projects`
2. You'll see a table with all your projects showing:
   - Project image (thumbnail)
   - Title
   - Category (Personal or Team)
   - Featured status
   - Action buttons (Edit, Delete)

### Add New Project

1. Click "Add New Project" button
2. Fill in the form:
   - **Title** (required): Project name
   - **Description** (required): Detailed project description
   - **Category** (required): Personal or Team project
   - **Technologies** (required): Comma-separated list (e.g., "React, Tailwind CSS, Node.js")
   - **GitHub URL** (optional): Link to source code
   - **Live Demo URL** (optional): Link to deployed project
   - **Image** (optional): Upload project screenshot/thumbnail
   - **Featured** (checkbox): Check to show on homepage
3. Click "Create Project"

**Tips**:
- Use high-quality images (recommended: 800x600px or larger)
- Keep descriptions clear and concise
- Featured projects appear on the homepage
- You can leave URLs empty if not available

### Edit Existing Project

1. From projects list, click "Edit" on the project you want to modify
2. Update any fields (all fields are pre-filled)
3. Upload a new image (optional - this will replace the old one)
4. Click "Update Project"

**Note**: If you upload a new image, the old one will be automatically deleted.

### Delete Project

1. From projects list, click "Delete" on the project
2. Confirm the deletion in the popup
3. Project and its image (if any) will be permanently deleted

**Warning**: Deletion is permanent and cannot be undone!

## 📸 Image Guidelines

### Best Practices
- **Format**: JPG or PNG
- **Size**: Under 2MB (smaller is better for performance)
- **Dimensions**: Minimum 800x600px, aspect ratio 4:3 or 16:9
- **Quality**: High-resolution but optimized
- **Content**: Clear project screenshots or mockups

### Troubleshooting Images
- **Upload fails**: Check file size (must be under 2MB)
- **Image doesn't show**: Verify storage buckets are public in Supabase
- **Slow loading**: Compress images before uploading

## 🎯 Featured Projects

Projects marked as "Featured" will:
- Appear on the homepage
- Be highlighted for visitors
- Show first in project lists (depending on UI design)

**Recommendation**: Keep 3-6 projects featured at a time.

## 🔒 Logout

1. Click "Logout" button in top-right corner
2. You'll be redirected to login page
3. All admin pages will be inaccessible until you login again

## ⚙️ Project Categories

### Personal Projects
- Projects you built alone
- Side projects
- Learning projects
- Freelance work (if solo)

### Team Projects
- Projects with your brother or others
- Collaborative work
- Open source contributions
- Work with clients as a team

## 🚨 Common Issues

### "Failed to create/update project"
**Causes**:
- Not connected to internet
- Supabase service is down
- Invalid data format
**Solution**: Check internet, verify all required fields, try again

### "Failed to upload image"
**Causes**:
- File too large (>2MB)
- Invalid file format
- Storage bucket not public
**Solution**: Compress image, use JPG/PNG only, check Supabase storage settings

### "Invalid credentials" on login
**Causes**:
- Wrong email or password
- User not created in Supabase
- Authentication not set up
**Solution**: Double-check credentials, verify user exists in Supabase Auth dashboard

### Can't access admin pages
**Causes**:
- Not logged in
- Session expired
- Authentication token invalid
**Solution**: Login again at `/admin/login`

## 💡 Tips & Best Practices

### Project Descriptions
- Start with what the project does
- Mention key features
- Explain technologies used
- Keep it 2-4 sentences
- Use active voice

### Technology Tags
- List in order of importance
- Use official names (React, not react or ReactJS)
- Include major tools only (don't list every small library)
- Example: "React, Node.js, PostgreSQL, Tailwind CSS"

### URLs
- Always use full URLs with https://
- Test links before saving
- GitHub: Use repository URL (not profile)
- Live Demo: Use deployed website URL

### Image Selection
- Show the main interface/homepage
- Include key features visible
- Use light mode screenshots (better visibility)
- Avoid text-heavy screenshots
- Crop out unnecessary parts

## 📋 Workflow Recommendation

When adding a new project:

1. ✅ Gather all project information first
2. ✅ Prepare and optimize project image
3. ✅ Write clear description
4. ✅ List technologies accurately
5. ✅ Get GitHub and live URLs ready
6. ✅ Login to admin dashboard
7. ✅ Fill form completely
8. ✅ Upload image
9. ✅ Check "Featured" if it's your best work
10. ✅ Create project
11. ✅ Visit homepage to verify it shows correctly

## 🔄 Updating Profile & Social Links

**Note**: Currently, profile and social links need to be updated directly in Supabase:

1. Go to Supabase dashboard
2. Navigate to Table Editor
3. Select `profile` or `social_links` table
4. Click on the row to edit
5. Update values
6. Save changes

Admin pages for these features will be added in future updates.

## 📞 Need Help?

If you encounter issues:
1. Check browser console for error messages
2. Verify internet connection
3. Check Supabase dashboard for service status
4. Review this guide and SETUP_GUIDE.md
5. Try logging out and back in

---

**Remember**: The admin dashboard is private and secure. Never share your login credentials!
