# GuideGo - Installation & Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.0 or higher
- **npm** 9.0+ or **yarn** 4.0+
- **Git** (for version control)
- A **Supabase account** (free tier available)

Check versions:
```bash
node --version
npm --version
git --version
```

## Step 1: Clone the Repository

```bash
# Clone the project
git clone https://github.com/yourusername/guidego.git

# Navigate to project directory
cd guidego
```

## Step 2: Install Dependencies

```bash
# Using npm
npm install

# OR using yarn
yarn install
```

This will install all required packages including:
- Next.js 16
- React 19
- Tailwind CSS
- Supabase client
- Lucide React icons

## Step 3: Set Up Supabase

### Create a Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up or log in to your account
3. Click "New Project"
4. Enter project details:
   - Name: `guidego`
   - Database Password: (save this!)
   - Region: Choose closest to your location
5. Wait for project to initialize (2-3 minutes)

### Initialize Database

1. In Supabase dashboard, go to "SQL Editor"
2. Click "New Query"
3. Copy the entire content from `scripts/init-guidego-db.sql`
4. Paste into the SQL editor
5. Click "Run" to execute
6. Verify tables are created in "Table Editor"

### Get API Keys

1. Go to "Project Settings" → "API"
2. Copy:
   - **Project URL** (looks like: `https://xxxxxxxxxxxx.supabase.co`)
   - **Anon Key** (public key for client)
3. Keep these safe!

## Step 4: Configure Environment Variables

### Create `.env.local` File

Create a new file in the project root: `.env.local`

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### Replace placeholders:
- `your-project` - Your Supabase project ID
- `your_anon_key_here` - The Anon Key from Step 3

**Important:** Never commit `.env.local` to git. It's already in `.gitignore`.

## Step 5: Start Development Server

```bash
# Using npm
npm run dev

# OR using yarn
yarn dev
```

The application will start at `http://localhost:3000`

## Step 6: Verify Installation

1. Open browser to `http://localhost:3000`
2. Check these pages:
   - **Home Page** - Should load with hero section
   - **Destinations** - Should show Mumbai, Pune, Nagpur
   - **Chat** - Should show chat interface
   - **About** - Should display about page

## Troubleshooting

### Issue: Cannot find module 'supabase'
**Solution:** Run `npm install` again, then restart dev server

### Issue: Database connection error
**Solution:** 
- Verify `.env.local` has correct URLs and keys
- Check Supabase project is active
- Ensure RLS policies are enabled

### Issue: Port 3000 already in use
**Solution:**
```bash
# Use a different port
npm run dev -- -p 3001
```

### Issue: Destination data not loading
**Solution:**
1. Go to Supabase dashboard
2. Check "destinations" table has data
3. Verify RLS policy allows public SELECT

### Issue: Chat not responding
**Solution:**
- Clear browser cache
- Restart development server
- Check console for errors (F12 → Console)

## Project Structure

```
guidego/
├── app/
│   ├── api/
│   │   └── chat/route.ts         # Chat API endpoint
│   ├── chat/
│   │   └── page.tsx              # Chat page
│   ├── destinations/
│   │   └── page.tsx              # Destinations page
│   ├── destination/[id]/
│   │   └── page.tsx              # Detail page
│   ├── about/
│   │   └── page.tsx              # About page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   ├── page.tsx                  # Home page
│   └── not-found.tsx             # 404 page
├── components/
│   ├── navbar.tsx
│   ├── hero.tsx
│   ├── destination-grid.tsx
│   ├── footer.tsx
│   ├── loading-spinner.tsx
│   ├── chat-interface.tsx
│   ├── itinerary-card.tsx
│   ├── hotel-card.tsx
│   ├── restaurant-card.tsx
│   ├── featured-stats.tsx
│   └── trust-section.tsx
├── scripts/
│   └── init-guidego-db.sql       # Database setup
├── public/
│   └── (static assets)
├── .env.local                    # Environment variables
├── package.json
├── tsconfig.json
├── next.config.mjs
└── README.md
```

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run linting
npm run lint
```

## Database Schema Quick Reference

### Destinations Table
```sql
id, name, description, image_url, best_season, 
highlights[], avg_temperature, created_at
```

### Itineraries Table
```sql
id, destination_id, title, duration_days, interests[],
description, activities[], estimated_cost, 
difficulty_level, created_at
```

### Hotels Table
```sql
id, destination_id, name, rating, price_per_night,
amenities[], address, phone, website, image_url, created_at
```

### Restaurants Table
```sql
id, destination_id, name, cuisine_type, rating,
price_range, specialties[], address, phone, 
website, image_url, created_at
```

### Chatbot Conversations Table
```sql
id, session_id, user_message, bot_response,
destination_id, created_at
```

## Customization Guide

### Change Brand Colors

Edit `app/globals.css`:
```css
--guidego-primary: #FF6B35;      /* Change this */
--guidego-secondary: #9D4EDD;    /* Change this */
--guidego-accent: #004E89;       /* Change this */
```

### Add New Destination

1. Open Supabase dashboard
2. Go to "destinations" table
3. Click "Insert" → "Insert row"
4. Fill in: name, description, best_season, highlights, avg_temperature
5. Data appears automatically on site

### Update Chat Responses

Edit `components/chat-interface.tsx`, modify `generateBotResponse()` function

### Add New Pages

Create new file in `app/` directory:
```bash
# Example: Create blog page
touch app/blog/page.tsx
```

## Performance Optimization

### Image Optimization
- Use Next.js `Image` component
- Images are automatically optimized

### Database Queries
- Queries are indexed for fast performance
- Consider adding pagination for large datasets

### Code Splitting
- Components are automatically code-split
- Lazy loading for non-critical components

## Testing

### Test Local Development
```bash
# Visit these URLs to test:
- http://localhost:3000/              # Home
- http://localhost:3000/destinations  # Destinations
- http://localhost:3000/chat          # Chat
- http://localhost:3000/about         # About
- http://localhost:3000/invalid       # 404
```

### Test Database Connection
Check browser console (F12) for any errors

## Deployment to Vercel

### Prerequisites
- GitHub account with repository
- Vercel account (free)

### Steps
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click "Deploy"

### Post-Deployment
1. Verify all pages load
2. Test chat functionality
3. Check database connectivity

## Getting Help

- Check [Next.js Documentation](https://nextjs.org/docs)
- See [Supabase Docs](https://supabase.com/docs)
- Review [Tailwind CSS Guide](https://tailwindcss.com/docs)
- Open GitHub issues for bugs

## Security Checklist

- ✅ Environment variables configured
- ✅ Supabase RLS enabled
- ✅ No sensitive data in code
- ✅ HTTPS enabled (automatic with Vercel)
- ✅ Input validation implemented

Happy building! 🚀
