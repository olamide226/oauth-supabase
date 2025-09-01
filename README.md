# OAuth Supabase POC

A Next.js proof of concept application demonstrating OAuth authentication with Supabase, featuring Google and GitHub OAuth providers alongside traditional email/password authentication.

## Features

- 🔐 Multiple authentication methods:
  - Email/Password authentication
  - Google OAuth
  - GitHub OAuth
- 🎨 Modern UI with Tailwind CSS and Radix UI components
- 🛡️ Protected routes and dashboard
- ⚡ Built with Next.js 13+ and TypeScript
- 🔄 Real-time authentication state management

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js 18+ 
- npm, yarn, or pnpm
- A Supabase account
- Google Cloud Platform account (for Google OAuth)
- GitHub account (for GitHub OAuth)

## Quick Setup

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd oauth-supabase-poc
npm install
```

### 2. Create Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Wait for the project to be fully initialized
3. Navigate to Settings → API to get your project credentials

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**Required Environment Variables:**

| Variable | Description | Where to find |
|----------|-------------|---------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Supabase Dashboard → Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key | Supabase Dashboard → Settings → API → Project API keys → anon public |

### 4. Configure OAuth Providers

#### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to Credentials → Create Credentials → OAuth 2.0 Client IDs
5. Configure the OAuth consent screen
6. Add authorized redirect URIs:
   ```
   https://your-project-ref.supabase.co/auth/v1/callback
   http://localhost:3000/auth/callback (for local development)
   ```
7. Copy the Client ID and Client Secret

#### GitHub OAuth Setup

1. Go to GitHub Settings → Developer settings → OAuth Apps
2. Click "New OAuth App"
3. Fill in the application details:
   - Application name: `Your App Name`
   - Homepage URL: `http://localhost:3000`
   - Authorization callback URL: `https://your-project-ref.supabase.co/auth/v1/callback`
4. Click "Register application"
5. Copy the Client ID and generate a Client Secret

#### Configure Providers in Supabase

1. In your Supabase dashboard, go to Authentication → Providers
2. Enable Google:
   - Toggle on Google
   - Enter your Google Client ID and Client Secret
3. Enable GitHub:
   - Toggle on GitHub  
   - Enter your GitHub Client ID and Client Secret
4. Configure redirect URLs in Authentication → URL Configuration:
   - Site URL: `http://localhost:3000`
   - Redirect URLs: Add `http://localhost:3000/dashboard`

### 5. Run the Application

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── validate-token/     # Token validation API route
│   ├── dashboard/              # Protected dashboard page
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Home/login page
├── components/
│   ├── ui/                    # Reusable UI components (Radix UI)
│   ├── Dashboard.tsx          # Dashboard component
│   └── LoginForm.tsx          # Authentication form component
├── hooks/
│   └── useAuth.ts             # Authentication hook
├── lib/
│   ├── supabase.ts           # Supabase client configuration
│   └── utils.ts              # Utility functions
└── README.md
```

## Key Components

### Authentication Hook (`hooks/useAuth.ts`)

Provides authentication state management and methods:
- `signInWithEmail(email, password)` - Email/password sign in
- `signUpWithEmail(email, password)` - Email/password sign up
- `signInWithProvider(provider)` - OAuth sign in (Google/GitHub)
- `signOut()` - Sign out user
- `user` - Current user object
- `session` - Current session object
- `loading` - Loading state

### Login Form (`components/LoginForm.tsx`)

Multi-tab authentication form supporting:
- Email/password sign in and sign up
- Google OAuth
- GitHub OAuth

### Dashboard (`components/Dashboard.tsx`)

Protected dashboard showing user information and providing sign-out functionality.

## Authentication Flow

1. User visits the home page and sees the login form
2. User can choose between:
   - Email/password authentication (sign in or sign up)
   - Google OAuth
   - GitHub OAuth
3. After successful authentication, user is redirected to `/dashboard`
4. Dashboard displays user information and allows sign out
5. Protected routes check authentication status

## Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Update Supabase redirect URLs to include your production domain
5. Deploy

### Environment Variables for Production

Make sure to update your OAuth provider settings and Supabase configuration with your production URLs:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Troubleshooting

### Common Issues

1. **OAuth redirects not working**: 
   - Check that redirect URLs are correctly configured in both Supabase and OAuth provider settings
   - Ensure URLs match exactly (including http/https)

2. **Environment variables not loading**:
   - Make sure `.env.local` is in the root directory
   - Restart the development server after adding variables
   - Check that variable names start with `NEXT_PUBLIC_` for client-side access

3. **Supabase connection issues**:
   - Verify your project URL and API key are correct
   - Check that your Supabase project is active and not paused

4. **Authentication state not persisting**:
   - Check browser console for errors
   - Verify that the useAuth hook is properly implemented

### Debug Mode

To enable debug mode, check the browser console for authentication-related logs and errors.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is a proof of concept and is provided as-is for educational purposes.

## Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review Supabase documentation: [supabase.com/docs](https://supabase.com/docs)
3. Check Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)

---

**Note**: This is a proof of concept application. For production use, consider additional security measures, error handling, and testing.
