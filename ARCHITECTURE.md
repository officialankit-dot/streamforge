# StreamForge - Architecture Overview

## Project Structure

```
streamforge/
├── app/                              # Expo Router screens
│   ├── _layout.tsx                   # Root layout (auth gating)
│   ├── (auth)/                       # Auth group
│   │   ├── _layout.tsx
│   │   ├── login.tsx                 # Email/password login
│   │   ├── signup.tsx                # Account creation
│   │   └── onboarding/               # 3-step onboarding
│   │       ├── _layout.tsx
│   │       ├── username.tsx          # Username selection
│   │       ├── category.tsx          # Creator category
│   │       └── platforms.tsx         # Platform links
│   └── (app)/                        # Main app group
│       ├── _layout.tsx               # Tab navigator
│       ├── home/
│       │   └── index.tsx             # Hero + profile + discover preview
│       ├── discover/
│       │   └── index.tsx             # Creator search & discovery
│       ├── creator/
│       │   └── [id].tsx              # Public creator profile
│       ├── messages/
│       │   ├── index.tsx             # Conversation list
│       │   └── [conversationId].tsx  # Real-time chat
│       └── profile/
│           └── index.tsx             # My profile (edit mode)
│
├── components/                       # Reusable components
│   ├── auth/
│   │   └── AuthGate.tsx              # Loading state
│   ├── home/                         # (Structure ready for future)
│   ├── profile/
│   ├── discover/
│   └── messages/
│
├── hooks/                            # Custom hooks
│   ├── useAuth.ts                    # Auth state + profile
│   ├── useRecording.ts               # Screen recording wrapper
│   └── useStreaming.ts               # RTMP streaming wrapper
│
├── lib/
│   └── supabase.ts                   # Supabase client configuration
│
├── styles/
│   └── globals.css                   # Tailwind directives
│
├── android/                          # Native Android code
│   ├── app/
│   │   └── src/main/
│   │       ├── java/com/anonymous/streamforge/
│   │       │   ├── ScreenCaptureModule.kt    # MediaProjection API wrapper
│   │       │   └── ScreenCapturePackage.kt   # React Native package
│   │       └── AndroidManifest.xml           # Permissions + config
│   └── build.gradle.kts              # Android build config
│
├── ios/                              # iOS files (managed by Expo)
├── node_modules/                     # Dependencies
│
├── .env.local                        # Environment variables (IGNORED)
├── app.json                          # Expo configuration
├── tailwind.config.js                # Tailwind CSS config
├── tsconfig.json                     # TypeScript config
├── package.json                      # Dependencies
├── SETUP.md                          # Complete setup guide
├── QUICKSTART.md                     # Quick start instructions
└── ARCHITECTURE.md                   # This file
```

## Data Flow

### Authentication Flow
```
Signup/Login
    ↓
Supabase Auth
    ↓
SessionChange Listener
    ↓
useAuth Hook (session + profile)
    ↓
Root Layout (auth gate)
    ↓
Onboarding or Home Screen
```

### Profile Data Flow
```
User Profile in Database
    ↓
useAuth Hook (fetches on session change)
    ↓
Home / Profile Screens
    ↓
Edit Profile
    ↓
Update Supabase
    ↓
Re-fetch in useAuth
```

### Real-time Messaging
```
User A sends message
    ↓
supabase.from('messages').insert()
    ↓
Supabase Realtime Channel
    ↓
User B channel subscriber
    ↓
setMessages() state update
    ↓
Chat screen re-renders
```

## State Management

### Auth State (Zustand not needed)
- Simple hook `useAuth.ts` manages session + profile
- Supabase handles session persistence automatically

### Component State
- React hooks (useState) for local screen state
- No global state needed currently

### Async State
- Loading states: ActivityIndicator
- Error states: Alert dialogs
- No Redux/MobX complexity

## Styling Approach

### Tailwind CSS with NativeWind
- All components use `className` prop
- No custom `StyleSheet.create()` needed
- Utility-first: `className="px-6 py-4 rounded-lg bg-blue-600"`
- Responsive: Breakpoints via `sm:`, `md:`, etc. (limited in React Native)

### Color Palette (Inferred from Code)
- Primary: `#2563eb` (blue-600)
- Text: `#111827` (gray-900) light, `#6b7280` (gray-600) secondary
- Borders: `#e5e7eb` (gray-200)
- Backgrounds: `#ffffff` (white), `#f3f4f6` (gray-100)

## API Integration

### Supabase Methods Used

**Auth**
```typescript
supabase.auth.signUp()           // Register
supabase.auth.signInWithPassword() // Login
supabase.auth.signOut()           // Logout
supabase.auth.onAuthStateChange() // Session listener
supabase.auth.getSession()        // Get current session
```

**Database (CRUD)**
```typescript
supabase.from('profiles').select()
supabase.from('profiles').insert()
supabase.from('profiles').update()
supabase.from('messages').insert()
supabase.from('conversations').insert()
```

**Real-time**
```typescript
supabase.channel('messages_channel')
  .on('postgres_changes', { event: 'INSERT', ... }, callback)
  .subscribe()
```

**Storage**
```typescript
supabase.storage.from('avatars').upload()
supabase.storage.from('avatars').getPublicUrl()
```

## Navigation Structure

### Route Groups

**`(auth)` — Unauthenticated routes**
- `/login` — Email/password login
- `/signup` — Account creation
- `/onboarding/[step]` — Username → Category → Platforms

**`(app)` — Authenticated routes with tabs**
- `/home` — Main dashboard
- `/discover` — Creator discovery
- `/messages` — Message list
- `/messages/[conversationId]` — Chat
- `/profile` — My profile (edit mode)
- `/creator/[id]` — Public creator profile

### Auth Gating Logic
```
_layout.tsx checks session
├─ If loading: show spinner
├─ If no session: render (auth) group
└─ If session exists: render (app) group
```

## Security Considerations

### Row Level Security (RLS)
- `profiles`: Everyone can view, only owner can update
- `conversation_participants`: Can only see own conversations
- `messages`: Can only view/send in own conversations

### Environment Variables
- `EXPO_PUBLIC_SUPABASE_URL` — Anon key, safe to expose
- `EXPO_PUBLIC_SUPABASE_ANON_KEY` — Anon key, safe to expose
- RLS policies enforce all permission checks server-side

### Session Storage
- AsyncStorage (local device storage)
- Not secure for sensitive data (use Secure Store if needed)
- Sufficient for JWT tokens (short-lived)

## Performance Optimizations

### Current
- FlatList for large creator lists (virtualizes)
- No images loaded unless visible (react-native-image-cache not added)
- Session cached in AsyncStorage (no re-auth on app restart)

### Ready for
- Image optimization: `expo-image` already installed
- Pagination: Can add `.range()` to Supabase queries
- Caching: React Query / TanStack Query integration
- Code splitting: Expo automatically handles this

## Native Modules

### ScreenCaptureModule.kt
```kotlin
Methods:
  - requestScreenCapture(): Promise<boolean>
  - startRecording(width, height, dpi, bitrate): Promise
  - stopRecording(): Promise<{filePath}>
  - getPermissions(): Promise<{recording, mediaProjection}>
```

**Implementation Status:**
- ✅ Basic structure created
- ✅ Permission declarations added
- ⏳ Full integration with React Native bridge (ready)
- ⏳ Permission request UI (needs `expo-permissions`)

## Testing Strategy

### Unit Tests (Not yet added)
```typescript
// Example: Test username uniqueness check
describe('Onboarding', () => {
  it('should reject duplicate username', async () => {
    // Mock Supabase
    // Check for error response
  });
});
```

### E2E Tests (Manual for now)
1. Create account → Check onboarding
2. Send message → Verify realtime
3. Upload avatar → Check display
4. Search creators → Filter works
5. Start recording → File saved

## Deployment

### Build Process
```bash
npx eas build --platform android --profile production
```

### Output
- `streamforge-1.0.0.aab` (for Google Play)
- `streamforge-1.0.0.apk` (direct install)

### Required Before Deploy
- Update version in app.json
- Test all features on real device
- Implement recording + streaming
- Add push notifications (optional)

## Future Enhancements

### Phase 2
- [ ] Video playback (viewing recordings)
- [ ] Recording file management (delete, share)
- [ ] Push notifications for messages
- [ ] Creator recommendations (ML-based)
- [ ] Follower system

### Phase 3
- [ ] Direct video streaming UI improvements
- [ ] Live analytics dashboard
- [ ] Subscriber tiers
- [ ] Revenue sharing
- [ ] Comments/reactions on streams

## Troubleshooting

### Common Issues

**Module not found error**
```bash
npm install && npm start -- --clear
```

**Supabase connection fails**
- Verify `.env.local` has correct URL/key
- Check project is active in Supabase dashboard
- Verify RLS policies aren't blocking reads

**Recording fails**
- Ensure `RECORD_AUDIO` permission granted
- Check Android version >= 5.0
- Verify `/Movies/StreamForge` folder permissions

**Messaging not real-time**
- Confirm Replication enabled in Supabase
- Check conversation_participants RLS policy
- Verify user_id is correct in messages

## Resources

- [Supabase React Native Guide](https://supabase.com/docs/guides/realtime)
- [Expo Router Docs](https://expo.dev/router)
- [React Native Official](https://reactnative.dev)
- [NativeWind Documentation](https://www.nativewind.dev)
- [Android MediaProjection Docs](https://developer.android.com/reference/android/media/projection/MediaProjection)
