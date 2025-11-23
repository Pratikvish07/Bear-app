# Quick Start Guide - Teacher Calendar

Get the teacher calendar feature up and running in 5 minutes!

## 🚀 Quick Setup (Development)

### Step 1: Install Dependencies

```bash
cd app
npm install
```

### Step 2: Run the App

```bash
# For Android
npm run android

# For iOS
npm run ios
```

### Step 3: Test the Calendar

1. Login to the app (use teacher credentials)
2. Navigate to "My Schedule"
3. Tap the "Calendar" button
4. You should see the calendar view!

**Note**: Google Calendar sync won't work yet - see full setup below.

---

## 🔧 Full Setup (With Google Calendar)

### Prerequisites

- Google account
- 10 minutes of time

### Step 1: Google Cloud Console

1. Go to https://console.cloud.google.com/
2. Create a new project: "BEAR Teacher App"
3. Enable "Google Calendar API"
4. Create OAuth 2.0 credentials:
   - **Android**: Use your SHA-1 fingerprint
   - **iOS**: Use your bundle identifier
   - **Web**: Create Web client (THIS IS IMPORTANT!)

### Step 2: Get SHA-1 (Android)

```bash
cd android
./gradlew signingReport
```

Copy the SHA1 under "Variant: debug"

### Step 3: Update the Code

Open `app/src/services/googleCalendar.ts`:

```typescript
// Line 18 - Replace this:
private static WEB_CLIENT_ID = 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com';

// With your actual Web Client ID from Google Cloud Console
```

### Step 4: Install & Run

```bash
cd app
npm install

# Android
npm run android

# iOS (additional step)
cd ios && pod install && cd ..
npm run ios
```

### Step 5: Test Google Sync

1. Open the app
2. Login as a teacher
3. Go to Calendar
4. Tap menu (⋮) → "Sync with Google Calendar"
5. Sign in with Google
6. Check your Google Calendar - events should appear!

---

## 🎯 Quick Test Checklist

- [ ] App runs without errors
- [ ] Calendar screen loads
- [ ] Appointments display correctly
- [ ] Can tap on appointments
- [ ] Can navigate to details
- [ ] Pull to refresh works
- [ ] Menu opens
- [ ] Google sign-in works (if configured)
- [ ] Events sync to Google Calendar (if configured)

---

## 🐛 Common Issues

### "Cannot find module 'react-native-calendars'"

**Solution**: Run `npm install` in the `app` directory

### "DEVELOPER_ERROR" when syncing

**Solution**:

- Make sure you're using the **Web Client ID**, not Android/iOS ID
- Verify SHA-1 fingerprint is correct
- Wait 5-10 minutes after creating credentials

### Calendar shows empty

**Solution**:

- Create test appointments via admin dashboard
- Make sure you're logged in as the correct teacher
- Check console logs for API errors

### iOS build fails

**Solution**:

```bash
cd ios
pod install
cd ..
npm run ios
```

---

## 📚 Need More Help?

- **Setup Issues**: See [GOOGLE_CALENDAR_SETUP.md](./GOOGLE_CALENDAR_SETUP.md)
- **Feature Details**: See [TEACHER_CALENDAR_README.md](./TEACHER_CALENDAR_README.md)
- **Full Documentation**: See [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md)

---

## 🎉 You're Done!

The teacher calendar is now ready to use. Teachers can:

✅ View all their appointments in a beautiful calendar
✅ See color-coded classes by type
✅ Sync with Google Calendar
✅ Get automatic reminders
✅ Navigate easily between list and calendar views

**Happy coding! 🚀**
