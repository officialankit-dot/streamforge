# StreamForge - Quick Start Guide

## ✅ What's Been Built

The app is fully scaffolded with all core screens and functionality. Here's what's ready:

### Auth & Onboarding ✅
- Email/Password signup and login
- 3-step onboarding (username → category → platforms)
- Session persistence with AsyncStorage
- Auto-redirect based on onboarding status

### Screens ✅
- **Home**: Hero section (Record/Go Live toggle), profile summary, discover preview
- **Discover**: Search creators, filter by category, view profiles
- **Creator Profile**: View creator info, platform links, message button
- **Messages**: Real-time chat with Supabase Realtime
- **Profile Edit**: Update avatar, bio, category, platform links
- **Tab Navigation**: Home → Discover → Messages → Profile

### Backend Integration ✅
- Supabase auth (email/password, Google OAuth, Phone OTP ready)
- Database schema (profiles, conversations, messages)
- Real-time messaging with Supabase channels
- Storage for avatars

### Styling ✅
- Tailwind CSS with NativeWind (all screens use `className`)
- Responsive design for mobile
- Dark mode ready

### Native Modules ✅
- Android ScreenCaptureModule.kt for recording
- Package declaration and manifest permissions

---

## 🚀 Next Steps (Required Before First Run)

### 1. Set Up Supabase

**a) Create a Supabase project:**
- Go to https://supabase.com
- Create a new project
- Note your **Project URL** and **Anon Key**

**b) Create the database tables:**
- Open SQL Editor in Supabase Dashboard
- Copy the SQL from SETUP.md (Database section)
- Run all queries

**c) Enable Realtime:**
- Go to Database > Replication
- Enable replication for `messages` table

**d) Create storage bucket:**
- Go to Storage > Buckets
- Create `avatars` bucket
- Make it public

**e) Enable Auth Providers:**
- Authentication > Providers > Email (disable email confirm for testing)
- (Optional) Google OAuth

### 2. Configure Environment

Create `.env.local` in project root:
```bash
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the App

**Option A: Expo Development Server**
```bash
npm start
# Then press 'a' for Android emulator
# or 's' to open dev menu on physical device
```

**Option B: Direct Android Build**
```bash
npm run android
```

**Option C: EAS Cloud Build** (recommended for production)
```bash
eas login
npx eas build --platform android --profile preview
```

---

## 🧪 Test Scenarios

### Scenario 1: Full Auth Flow
1. Open app → Login screen
2. Click "Sign up" → Create account with email/password
3. Onboarding Step 1: Enter username (check uniqueness)
4. Onboarding Step 2: Select category (Gamer, Coder, etc.)
5. Onboarding Step 3: Add at least one platform link
6. Should navigate to Home screen
7. ✅ Should see profile section with data

### Scenario 2: Discover & Messaging
1. From Home, tap "See All" in Discover section
2. Search for another user (create 2nd account first)
3. Filter by category
4. Tap creator card
5. Tap message button in top-right
6. Send a message
7. Go to Messages tab
8. ✅ Should see real-time message appear

### Scenario 3: Profile Editing
1. Tap Profile tab
2. Tap avatar to upload new image
3. Edit display name and bio
4. Change category
5. Add/remove platform links
6. Tap "Save Changes"
7. ✅ Should persist on refresh

---

## 📦 Still Needed (Placeholders Ready)

### 1. RTMP Streaming Integration
Currently, streaming shows alerts. To implement:
```bash
npm install react-native-rtmp-publisher
```
Then update `home/index.tsx` to use RTMPPublisher component.

### 2. Media Permissions
Android permissions are declared in `AndroidManifest.xml`, but runtime permissions handling needs:
```bash
npm install expo-media-library
npm install react-native-permissions
```

### 3. Recording File Playback
Add video player to view recordings:
```bash
npm install react-native-video
```

### 4. Push Notifications (Optional)
For message notifications:
```bash
npm install expo-notifications
```

---

## 🐛 Debugging Tips

### Clear cache and rebuild
```bash
npm start -- --clear
npx expo prebuild --clean
npm run android
```

### Check Supabase connection
```typescript
// In any screen:
const { data, error } = await supabase.from('profiles').select('*').limit(1);
console.log({ data, error });
```

### View native errors
```bash
adb logcat | grep -E "(Error|Exception|React|Supabase)"
```

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `app/_layout.tsx` | Root layout with auth gating |
| `lib/supabase.ts` | Supabase client setup |
| `hooks/useAuth.ts` | Auth state and profile |
| `app/(auth)/` | All auth screens |
| `app/(app)/` | All app screens |
| `android/.../ScreenCaptureModule.kt` | Native recording |

---

## 🔗 Resources

- **Supabase Docs**: https://supabase.com/docs
- **Expo Router**: https://expo.dev/router
- **React Native**: https://reactnative.dev
- **NativeWind**: https://www.nativewind.dev
- **EAS**: https://docs.expo.dev/eas

---

## 🎯 Success Checklist

- [ ] Created Supabase project and ran SQL
- [ ] Added `.env.local` with Supabase credentials
- [ ] Ran `npm install`
- [ ] Started app with `npm start`
- [ ] Signed up with email
- [ ] Completed onboarding
- [ ] Viewed home screen
- [ ] Searched for creators in Discover
- [ ] Sent a message to another user
- [ ] Edited profile

Once all ✅, your StreamForge app is ready for development!

---

## 📝 Notes

- All screens use Tailwind CSS (className) - no custom StyleSheet needed
- Supabase handles auth state automatically
- Real-time messaging works out of the box
- Native module for recording is ready for integration
- RTMP streaming placeholder ready for library integration

Happy building! 🚀
