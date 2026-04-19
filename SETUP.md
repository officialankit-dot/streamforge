# StreamForge Android App - Setup Guide

## Project Overview
StreamForge is a React Native (Expo) Android app for content creators. Features include:
- User authentication (email/password, Google OAuth, Phone OTP)
- Screen recording at custom resolutions
- Live streaming to YouTube, Twitch, Instagram, Facebook
- Creator profiles with portfolio links
- Creator discovery with search and filtering
- Real-time in-app messaging

## Prerequisites
- Node.js 18+ and npm
- Android SDK (for EAS build or local development)
- Expo CLI: `npm install -g expo-cli`
- Supabase account: https://supabase.com

## 1. Supabase Setup

### Create a Supabase Project
1. Go to https://supabase.com and create a new project
2. Note your project URL and anon key

### Create Database Tables
Run these SQL queries in Supabase SQL Editor:

```sql
-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (extends auth.users)
create table public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  username     text unique not null,
  display_name text,
  bio          text,
  avatar_url   text,
  category     text not null,
  platform_links jsonb default '[]',
  is_onboarded boolean default false,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

-- Row Level Security for profiles
alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone"
  on public.profiles for select using (true);

create policy "Users can update their own profile"
  on public.profiles for update using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert with check (auth.uid() = id);

-- Conversations table
create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Conversation participants (many-to-many)
create table public.conversation_participants (
  conversation_id uuid references public.conversations(id) on delete cascade,
  user_id         uuid references public.profiles(id) on delete cascade,
  joined_at       timestamptz default now(),
  primary key (conversation_id, user_id)
);

alter table public.conversation_participants enable row level security;

create policy "Users see their own conversations"
  on public.conversation_participants for select
  using (auth.uid() = user_id);

-- Messages table
create table public.messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid references public.conversations(id) on delete cascade,
  sender_id       uuid references public.profiles(id) on delete set null,
  content         text not null,
  created_at      timestamptz default now()
);

alter table public.messages enable row level security;

create policy "Participants can view messages"
  on public.messages for select
  using (
    exists (
      select 1 from public.conversation_participants cp
      where cp.conversation_id = messages.conversation_id
      and cp.user_id = auth.uid()
    )
  );

create policy "Participants can insert messages"
  on public.messages for insert
  with check (
    sender_id = auth.uid() and
    exists (
      select 1 from public.conversation_participants cp
      where cp.conversation_id = messages.conversation_id
      and cp.user_id = auth.uid()
    )
  );

-- Indexes
create index on public.messages(conversation_id, created_at desc);
create index on public.profiles(category);
create index on public.profiles(username);
create index on public.conversation_participants(user_id);
```

### Enable Realtime
1. In Supabase Dashboard, go to Database > Replication
2. Enable replication for the `messages` table

### Create Storage Bucket
1. Go to Storage > Buckets
2. Create a new bucket named `avatars`
3. Set it to public access
4. Enable "File upload RLS policies" for security

### Enable Email Auth (Optional)
1. Go to Authentication > Providers > Email
2. Disable "Confirm email" if you want instant access (for testing)
3. For production, enable email confirmation

### Enable Google OAuth (Optional)
1. Go to Authentication > Providers > Google
2. Create a Google OAuth app at https://console.cloud.google.com
3. Add redirect URI: `https://<your-supabase-url>/auth/v1/callback`

## 2. Environment Setup

### Create .env.local
```bash
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url_here
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### Install Dependencies
```bash
npm install
```

## 3. Run the App

### Development Build
```bash
# Start Expo server
npm start

# Run on Android emulator or device
npm run android
```

### Production Build with EAS
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build for Android
npx eas build --platform android
```

## Project Structure

```
streamforge/
├── app/
│   ├── _layout.tsx                 # Root layout with auth gating
│   ├── (auth)/                     # Auth screens
│   │   ├── login.tsx
│   │   ├── signup.tsx
│   │   └── onboarding/             # 3-step onboarding
│   └── (app)/                      # Main app screens (tab navigator)
│       ├── home/
│       ├── discover/
│       ├── profile/
│       ├── messages/
│       └── creator/[id].tsx
├── components/
│   ├── auth/
│   ├── home/
│   ├── profile/
│   ├── discover/
│   └── messages/
├── hooks/
│   ├── useAuth.ts
│   └── useMessages.ts
├── lib/
│   └── supabase.ts
├── styles/
│   └── globals.css
└── tailwind.config.js
```

## Key Features Implementation

### 1. Authentication
- Email/password signup via Supabase
- JWT session management with AsyncStorage
- Auto-session restoration on app launch
- Redirect to onboarding if not completed

### 2. Onboarding
- Step 1: Username selection (uniqueness check)
- Step 2: Creator category selection
- Step 3: Platform links (minimum 1 required)

### 3. Recording & Streaming
> Note: Recording and streaming features require native modules (not yet implemented)
- Recording: Uses Android MediaProjection API (custom native module needed)
- Streaming: Requires `react-native-rtmp-publisher` library

### 4. Discover
- Search creators by username
- Filter by category
- View creator profiles with platform links

### 5. Messaging
- Real-time chat with Supabase Realtime
- 1:1 conversations
- Message history

## Next Steps (Not Yet Implemented)

### 1. Native Screen Recording Module
You'll need to create `ScreenCaptureModule.kt` in the Android folder to wrap the MediaProjection API. This is the most complex part.

### 2. RTMP Streaming
Install `react-native-rtmp-publisher`:
```bash
npm install react-native-rtmp-publisher
```

### 3. Build Configuration
Update `android/app/build.gradle.kts` to:
- Add camera and microphone permissions
- Link native modules
- Configure build variants

## Testing Checklist

- [ ] Auth: Sign up with email → onboarding → home
- [ ] Profile: Edit profile, upload avatar
- [ ] Discover: Search creators, filter by category
- [ ] Messaging: Open creator profile → send message → real-time chat
- [ ] Recording: (requires native module implementation)
- [ ] Streaming: (requires RTMP library setup)

## Troubleshooting

### "Modules not found" error
```bash
npm install
npm start -- --clear
```

### Supabase connection issues
- Verify `.env.local` has correct credentials
- Check Supabase project is active
- Verify RLS policies allow your user

### Android build fails
- Run `npx expo prebuild --clean`
- Check Android SDK version compatibility
- Verify all dependencies are installed

## Support Resources

- Expo Documentation: https://docs.expo.dev
- React Native Docs: https://reactnative.dev
- Supabase Docs: https://supabase.com/docs
- Expo Router: https://expo.dev/router
- NativeWind: https://www.nativewind.dev
