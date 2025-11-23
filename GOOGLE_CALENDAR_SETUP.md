# Google Calendar Integration Setup Guide

This guide will help you set up Google Calendar integration for the BEAR Teacher Calendar feature.

## Prerequisites

- Google Cloud Console account
- Android/iOS development environment set up
- React Native project configured

## Step 1: Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click **"Select a project"** → **"New Project"**
3. Enter project name: `BEAR Teacher App`
4. Click **"Create"**

## Step 2: Enable Google Calendar API

1. In your project, go to **"APIs & Services"** → **"Library"**
2. Search for **"Google Calendar API"**
3. Click on it and press **"Enable"**

## Step 3: Create OAuth 2.0 Credentials

### For Android:

1. Go to **"APIs & Services"** → **"Credentials"**
2. Click **"Create Credentials"** → **"OAuth client ID"**
3. Select **"Android"** as application type
4. Enter package name: `com.bear.app` (or your actual package name)
5. Get SHA-1 certificate fingerprint:

```bash
# For debug build
cd android
./gradlew signingReport

# Look for SHA1 under "Variant: debug"
# Copy the SHA1 fingerprint (format: XX:XX:XX:...)
```

6. Paste the SHA-1 fingerprint
7. Click **"Create"**
8. **Save the Client ID** (you'll need this)

### For iOS:

1. Click **"Create Credentials"** → **"OAuth client ID"**
2. Select **"iOS"** as application type
3. Enter bundle identifier: `com.bear.app` (or your actual bundle ID)
4. Click **"Create"**
5. **Save the Client ID**

### For Web (Required for React Native):

1. Click **"Create Credentials"** → **"OAuth client ID"**
2. Select **"Web application"**
3. Name it: `BEAR Web Client`
4. Add authorized JavaScript origins (optional for now)
5. Click **"Create"**
6. **Copy the Web Client ID** - This is what you'll use in the app!

## Step 4: Configure the App

### Update GoogleCalendarService

Open `/app/src/services/googleCalendar.ts` and replace the Web Client ID:

```typescript
private static WEB_CLIENT_ID = 'YOUR_ACTUAL_WEB_CLIENT_ID.apps.googleusercontent.com';
```

Replace `YOUR_ACTUAL_WEB_CLIENT_ID` with the Web Client ID from Step 3.

### For Android Configuration

1. Open `android/app/build.gradle`
2. Add the following to `defaultConfig`:

```gradle
defaultConfig {
    // ... existing config
    manifestPlaceholders = [
        'appAuthRedirectScheme': 'com.googleusercontent.apps.YOUR_CLIENT_ID'
    ]
}
```

### For iOS Configuration

1. Open `ios/BearApp/Info.plist`
2. Add the following before the closing `</dict>` tag:

```xml
<key>CFBundleURLTypes</key>
<array>
    <dict>
        <key>CFBundleURLSchemes</key>
        <array>
            <string>com.googleusercontent.apps.YOUR_CLIENT_ID</string>
        </array>
    </dict>
</array>
```

## Step 5: Install Dependencies

```bash
cd app
npm install
```

Or if using yarn:

```bash
cd app
yarn install
```

### For iOS (additional step):

```bash
cd ios
pod install
cd ..
```

## Step 6: Test the Integration

1. Run the app:

```bash
# For Android
npm run android

# For iOS
npm run ios
```

2. Login as a teacher
3. Navigate to **"My Schedule"**
4. Click the **"Calendar"** button
5. Click the menu (three dots) → **"Sync with Google Calendar"**
6. Sign in with your Google account
7. Grant calendar permissions
8. Your appointments should sync to Google Calendar!

## Troubleshooting

### Error: "DEVELOPER_ERROR"

- **Cause**: SHA-1 fingerprint doesn't match or Web Client ID is incorrect
- **Solution**:
  - Verify SHA-1 fingerprint matches exactly
  - Ensure you're using the **Web Client ID**, not Android/iOS Client ID
  - Wait 5-10 minutes after creating credentials for changes to propagate

### Error: "Sign in cancelled"

- **Cause**: User cancelled the sign-in flow
- **Solution**: This is normal user behavior, no action needed

### Error: "SIGN_IN_REQUIRED"

- **Cause**: User needs to sign in again
- **Solution**: Call `GoogleCalendarService.signIn()` again

### Error: "Play Services not available"

- **Cause**: Google Play Services not installed (Android only)
- **Solution**: Install Google Play Services on the device/emulator

### Events not appearing in Google Calendar

- **Cause**: Calendar API not enabled or insufficient permissions
- **Solution**:
  - Verify Google Calendar API is enabled in Cloud Console
  - Check that calendar scope is included in the sign-in request
  - Sign out and sign in again to refresh permissions

## Security Best Practices

1. **Never commit credentials to Git**

   - Add `.env` file to `.gitignore`
   - Store Client ID in environment variables

2. **Use different credentials for dev/staging/prod**

   - Create separate OAuth clients for each environment

3. **Implement token refresh**

   - The library handles this automatically
   - Monitor for `SIGN_IN_REQUIRED` errors

4. **Limit API scopes**
   - Only request calendar permissions, not full Google account access

## Features Implemented

✅ **Sign in with Google**
✅ **Sync appointments to Google Calendar**
✅ **Color-coded events by class type**
✅ **Automatic reminders (30 min before, 24 hours before)**
✅ **Event metadata (appointment ID, status)**
✅ **Batch syncing to avoid rate limits**
✅ **Error handling and user feedback**

## API Rate Limits

Google Calendar API has the following limits:

- **Queries per day**: 1,000,000
- **Queries per 100 seconds per user**: 500
- **Queries per 100 seconds**: 10,000

The app implements:

- Batch processing (5 events at a time)
- 500ms delay between batches
- Error handling for rate limit errors

## Additional Resources

- [Google Calendar API Documentation](https://developers.google.com/calendar/api/guides/overview)
- [React Native Google Sign-In](https://github.com/react-native-google-signin/google-signin)
- [OAuth 2.0 for Mobile Apps](https://developers.google.com/identity/protocols/oauth2/native-app)

## Support

If you encounter issues:

1. Check the console logs for detailed error messages
2. Verify all credentials are correct
3. Ensure APIs are enabled in Google Cloud Console
4. Check that the app has proper permissions on the device

## Next Steps

Consider implementing:

- Two-way sync (import events from Google Calendar)
- Conflict resolution for overlapping appointments
- Selective sync (choose which appointments to sync)
- Calendar selection (sync to specific Google Calendar)
- Recurring events support
