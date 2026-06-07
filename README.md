# GuideGo - AI Travel Assistant for Maharashtra

A smart, web-based travel assistant that streamlines travel planning across Maharashtra destinations. GuideGo provides an intuitive interface for selecting destinations, choosing pre-designed itineraries, and interacting with an AI-powered chatbot for personalized travel guidance.

## Features

### 🗺️ Destination Explorer
- Browse three major Maharashtra destinations: Mumbai, Pune, and Nagpur
- Detailed destination information with highlights, best seasons, and temperature data
- Beautiful card-based UI with quick access to key information

### 📝 Curated Itineraries
- Pre-designed itineraries tailored to different interests and durations
- Information on activities, estimated costs, and difficulty levels
- Filter by destination for personalized recommendations

### 🏨 Hotel & Restaurant Finder
- Comprehensive hotel recommendations with ratings, amenities, and pricing
- Curated restaurant suggestions with cuisine types and specialties
- Easy booking integration points for reservations

### 🤖 AI Chatbot Assistant
- Real-time conversation with intelligent travel assistant
- NLP-powered responses tailored to user queries
- Suggestions for destinations, itineraries, hotels, and dining
- Budget planning assistance and travel tips

### 🎨 Modern, Professional UI
- Responsive design that works on all devices
- Clean, intuitive navigation
- Optimized performance with smooth animations
- Accessibility-first approach

## Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **Lucide React** - Beautiful icon library
- **React** 19.2 - UI library

### Backend & Database
- **Supabase** - PostgreSQL database with real-time capabilities
- **Next.js API Routes** - Serverless backend functions
- **Row Level Security (RLS)** - Secure data access

### Libraries
- `@supabase/ssr` - Supabase client for server and client components
- `lucide-react` - Icon library
- `class-variance-authority` - Component variants
- `tailwind-merge` - Tailwind class merging

## Project Structure

```
app/
├── layout.tsx              # Root layout with metadata
├── globals.css             # Global styles and design tokens
├── page.tsx                # Home page
├── chat/
│   └── page.tsx           # Chat interface page
├── destinations/
│   └── page.tsx           # All destinations page
├── destination/
│   └── [id]/
│       └── page.tsx       # Individual destination detail
└── api/
    └── chat/
        └── route.ts       # Chat API endpoint

components/
├── navbar.tsx             # Navigation header
├── hero.tsx               # Hero section
├── destination-grid.tsx   # Destination cards grid
├── footer.tsx             # Footer
├── loading-spinner.tsx    # Loading animation
├── chat-interface.tsx     # Chat UI component
├── itinerary-card.tsx     # Itinerary card component
├── hotel-card.tsx         # Hotel card component
└── restaurant-card.tsx    # Restaurant card component

scripts/
└── init-guidego-db.sql    # Database schema and seed data
```

## Database Schema

### Tables
- **destinations** - Maharashtra destinations with highlights
- **itineraries** - Curated travel plans per destination
- **hotels** - Accommodation options
- **restaurants** - Dining recommendations
- **chatbot_conversations** - Conversation history

All tables have Row Level Security (RLS) enabled for public read access.

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd guidego
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
Create a `.env.local` file:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features in Detail

### Home Page
- Hero section with value proposition
- Statistics about destinations and itineraries
- Destination grid with filtering
- Quick access to chat assistant

### Destination Detail Page
- Comprehensive destination information
- Related itineraries
- Hotel recommendations
- Restaurant suggestions
- Booking integration points

### Chat Interface
- Conversational AI assistant
- Context-aware responses
- Travel planning guidance
- Hotel and restaurant recommendations
- Budget planning support

## Customization

### Styling
Customize the brand colors in `app/globals.css`:
```css
--guidego-primary: #FF6B35;
--guidego-secondary: #9D4EDD;
--guidego-accent: #004E89;
```

### Database
Add more destinations, itineraries, hotels, or restaurants via the Supabase dashboard or by running SQL scripts.

### Chat Responses
Modify AI responses in `components/chat-interface.tsx` function `generateBotResponse()`.

## Production Deployment

### Deploy to Vercel
```bash
vercel deploy
```

### Set Environment Variables
1. Go to Vercel project settings
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy

## Performance Optimization

- Server-side rendering for SEO
- Image optimization with Next.js
- Efficient database queries with indexes
- Client-side caching with SWR patterns
- Lazy loading for components

## Security

- Row Level Security (RLS) on all database tables
- Environment variables for sensitive data
- Input validation and sanitization
- CORS configuration for API endpoints

## Future Enhancements

- User authentication and profiles
- Personalized itinerary builder
- Real-time booking integration
- Review and rating system
- Multi-language support
- Advanced AI with GPT integration
- Payment processing with Stripe
- User-generated content and reviews

## Support

For issues or questions, please open an issue on GitHub or contact support@guidego.io

## License

MIT License - feel free to use this project for your own purposes.

## Credits

Built with modern web technologies for an exceptional user experience.
