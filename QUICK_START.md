# Quick Start Guide

This is a simplified version of the setup process. For detailed instructions, see [SETUP_GUIDE.md](./SETUP_GUIDE.md).

## 🚀 5-Minute Setup

### Step 1: Install Dependencies (2 minutes)
```bash
npm install
```

### Step 2: Create Supabase Project (3 minutes)
1. Go to https://supabase.com and sign up
2. Click "New Project"
3. Wait for it to initialize

### Step 3: Setup Database (1 minute)
1. In Supabase, go to **SQL Editor**
2. Copy-paste entire `supabase-setup.sql` file
3. Click **Run**

### Step 4: Create Storage (30 seconds)
1. Go to **Storage** in Supabase
2. Create bucket: `project-images` (make it PUBLIC)
3. Create bucket: `profile-images` (make it PUBLIC)

### Step 5: Create Admin User (30 seconds)
1. Go to **Authentication** → **Users**
2. Click "Add user"
3. Enter your email and password
4. Check "Auto Confirm User"
5. Click "Create user"
6. **SAVE YOUR PASSWORD!**

### Step 6: Get Your Keys (30 seconds)
1. Go to **Project Settings** → **API**
2. Copy **Project URL** (looks like: `https://xxx.supabase.co`)
3. Copy **anon public** key (long string)

### Step 7: Configure Environment (30 seconds)
Create a file named `.env` in project root:

```env
VITE_SUPABASE_URL=paste_your_project_url_here
VITE_SUPABASE_ANON_KEY=paste_your_anon_key_here
```

### Step 8: Run the App! (10 seconds)
```bash
npm run dev
```

### Step 9: Test Admin Login (1 minute)
1. Open browser to `http://localhost:5173/admin/login`
2. Login with the email/password from Step 5
3. You should see the dashboard!
4. Try adding a test project

## ✅ That's It!

You now have:
- ✅ Full backend running
- ✅ Database configured
- ✅ Authentication working
- ✅ Admin dashboard accessible
- ✅ Ready to add projects

## 🎨 Next: Design the UI

The backend is complete. Now you can:
1. Find design inspiration
2. Build the public homepage
3. Style the components
4. Add animations

See [TODO.md](./TODO.md) for the full development checklist.

## 🆘 Something Not Working?

Check these common issues:

### npm install fails or times out
- Just wait, it can take 10+ minutes on slow connections
- Or try: `npm install --legacy-peer-deps`

### Can't login to admin
- Verify you created the user in Supabase Auth
- Check email/password are correct
- Make sure "Auto Confirm User" was checked

### "Invalid API key" error
- Double-check your `.env` file
- No quotes around values
- No extra spaces
- Restart dev server after changing `.env`

### Images won't upload
- Verify buckets are PUBLIC
- Check bucket names: `project-images` and `profile-images`
- Try smaller image (under 1MB)

## 📚 Full Documentation

- **Detailed Setup**: [SETUP_GUIDE.md](./SETUP_GUIDE.md)
- **Admin Usage**: [ADMIN_GUIDE.md](./ADMIN_GUIDE.md)
- **Development**: [TODO.md](./TODO.md)
- **Overview**: [README.md](./README.md)

---

**Need more help?** Read the full [SETUP_GUIDE.md](./SETUP_GUIDE.md) with screenshots and troubleshooting.
