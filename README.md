# Persona Chat

A web application where users can interact with multiple AI personas, each with its own personality, style, and helper capabilities. Users can chat, save drafts, manage tasks, and perform other productivity tasks using AI assistance.

## Features

### MVP Features
- **User Authentication** - Sign in via Google/Email using Clerk
- **Multiple AI Personas** - Choose from 3 default personas (Lilo, Alex, Dev)
- **Chat Interface** - Clean, responsive UI with streaming AI responses
- **Conversation Management** - Save and manage multiple conversation threads
- **Task Creation** - AI can create and manage to-do items
- **Draft Saving** - Save email and message drafts suggested by AI
- **Dark/Light Mode** - Automatic theme based on system preferences

## Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TailwindCSS v4, ShadCN UI
- **Backend**: Next.js API Routes (Edge Runtime)
- **Database**: PostgreSQL with Prisma ORM
- **AI**: Google Gemini 1.5 Flash via AI SDK
- **Authentication**: Clerk

## Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (local or hosted)
- Clerk account (free tier available)
- Google AI API key (Gemini)

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd persona
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

Then fill in the following environment variables in `.env`:

#### Database
```env
DATABASE_URL="postgresql://user:password@localhost:5432/persona_chat?schema=public"
```

Get a PostgreSQL database:
- **Local**: Install PostgreSQL locally
- **Hosted**: Use [Supabase](https://supabase.com), [Railway](https://railway.app), or [Neon](https://neon.tech)

#### Clerk Authentication
1. Go to [Clerk Dashboard](https://dashboard.clerk.com)
2. Create a new application
3. Copy your publishable and secret keys:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx
CLERK_SECRET_KEY=sk_test_xxxxx
```

4. Configure OAuth providers (optional but recommended):
   - Go to "User & Authentication" → "Social Connections"
   - Enable Google OAuth

#### Google AI (Gemini)
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create an API key
3. Add it to your `.env`:

```env
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

### 4. Set up the database

Run the database migrations and seed default personas:

```bash
npm run db:setup
```

This will:
- Push the Prisma schema to your database
- Create tables for personas, conversations, messages, tasks, and drafts
- Seed 3 default personas (Lilo, Alex, Dev)

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
persona/
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Seed script for default personas
├── src/
│   ├── app/
│   │   ├── api/               # API routes
│   │   │   ├── chat/          # AI streaming endpoint
│   │   │   ├── personas/      # Persona CRUD
│   │   │   ├── conversations/ # Conversation management
│   │   │   ├── tasks/         # Task management
│   │   │   └── drafts/        # Draft management
│   │   ├── sign-in/           # Clerk sign-in page
│   │   ├── sign-up/           # Clerk sign-up page
│   │   └── page.tsx           # Main chat interface
│   ├── components/
│   │   ├── ui/                # ShadCN UI components
│   │   ├── chat/              # Chat components
│   │   ├── sidebar/           # Sidebar components
│   │   ├── personas/          # Persona components
│   │   ├── tasks/             # Task components
│   │   └── drafts/            # Draft components
│   ├── lib/
│   │   ├── ai/                # AI utilities (prompts, actions)
│   │   ├── db/                # Database client
│   │   └── utils/             # Utility functions
│   └── types/                 # TypeScript types
├── middleware.ts              # Clerk middleware
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:push` - Push Prisma schema to database
- `npm run db:seed` - Seed default personas
- `npm run db:setup` - Push schema and seed (combined)
- `npm run db:studio` - Open Prisma Studio (database GUI)

## Usage

### Creating a New Chat

1. Sign in with your account
2. Click "New Chat" in the sidebar
3. Select a persona (Lilo, Alex, or Dev)
4. Start chatting!

### AI Capabilities

The AI can help you with:

- **Tasks**: The AI can create tasks using format `[TASK: title | priority: high | due: 2024-12-31]`
- **Drafts**: The AI can create email drafts using format `[DRAFT: subject | content]`
- **General Assistance**: Each persona has unique capabilities for productivity, coding, or business

### Default Personas

- **Lilo**: Friendly and cheerful productivity assistant (todo, calendar, email, summarize, brainstorm)
- **Alex**: Professional business assistant (email, calendar, sales, summarize)
- **Dev**: Technical coding assistant (code, todo, brainstorm, summarize)

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Add environment variables
5. Deploy!

### Environment Variables on Vercel

Make sure to add all the environment variables from your `.env` file to the Vercel project settings.

## Troubleshooting

### Database Connection Issues

- Make sure your `DATABASE_URL` is correct
- Check that your database is running
- Verify network access to your database

### Clerk Authentication Issues

- Verify your Clerk keys are correct
- Check that your Clerk application is in "Development" mode
- Ensure the redirect URLs are configured correctly

### AI Streaming Issues

- Verify your Google AI API key is valid
- Check your API quota/limits
- Make sure the Gemini model name is correct

## Roadmap

### Phase 2 Features (Post-MVP)
- Custom persona creation
- Google Calendar integration
- Outlook Calendar integration
- Slack integration
- Email draft sending
- CRM integrations (Stripe, Salesforce)
- Enhanced conversation context and memory
- File attachments
- Voice input
- Mobile responsive improvements

## License

MIT
