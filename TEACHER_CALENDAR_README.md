# Teacher Calendar Feature

A beautiful, feature-rich calendar view for teachers to manage their class appointments with Google Calendar integration.

## Features

### 📅 Calendar Views

- **Agenda View**: Scrollable list of appointments organized by date
- **Month Overview**: Visual calendar with marked dates
- **Color-Coded Events**: Each class type has a unique color
- **Status Indicators**: Visual distinction between scheduled, completed, and cancelled classes

### 🎨 User Interface

- **Intuitive Design**: Clean, modern interface matching BEAR branding
- **Smooth Animations**: Native-feeling transitions and interactions
- **Pull to Refresh**: Easily update appointment data
- **Empty States**: Helpful messages when no classes are scheduled
- **Loading States**: Clear feedback during data fetching

### 🔄 Google Calendar Integration

- **One-Click Sync**: Sync all appointments to Google Calendar
- **Smart Syncing**: Only syncs active (non-cancelled) appointments
- **Batch Processing**: Efficient syncing with rate limit protection
- **Color Mapping**: Class types automatically assigned Google Calendar colors
- **Automatic Reminders**: 30 minutes and 24 hours before each class
- **Event Metadata**: Stores appointment ID and status for future two-way sync

### 📱 Navigation

- **Seamless Integration**: Easy navigation between list and calendar views
- **Quick Actions**: Direct access to appointment details
- **Directions Button**: Quick link to school location (ready for maps integration)

## Class Type Colors

Each class type is assigned a unique color for easy visual identification:

| Class Type       | Color     | Emoji     |
| ---------------- | --------- | --------- |
| Music            | Purple 🎵 | `#9C27B0` |
| Visual Arts      | Red 🎨    | `#FF5722` |
| Dance + Movement | Pink 💃   | `#E91E63` |
| Media Arts       | Blue 🎬   | `#3F51B5` |
| Wellness + SEL   | Green 🧘  | `#4CAF50` |
| Tutoring         | Blue 📚   | `#2196F3` |
| Animation        | Orange 🎞️ | `#FF9800` |
| Drama            | Red 🎭    | `#F44336` |
| STEM             | Cyan 🔬   | `#00BCD4` |
| Fashion Design   | Gray 👗   | `#9E9E9E` |
| Cooking          | Orange 👨‍🍳 | `#FF6F00` |
| Sports           | Green ⚽  | `#8BC34A` |
| Shooting         | Gray 🎯   | `#607D8B` |
| Archery          | Brown 🏹  | `#795548` |

## Usage

### For Teachers

1. **Access Calendar**:

   - From the Schedule screen, tap the "Calendar" button
   - Or navigate directly to "My Calendar" from the menu

2. **View Appointments**:

   - Scroll through the agenda to see upcoming classes
   - Tap on any date in the calendar to jump to that day
   - Tap on an appointment card to view full details

3. **Sync with Google Calendar**:

   - Tap the menu icon (three dots) in the top right
   - Select "Sync with Google Calendar"
   - Sign in with your Google account (first time only)
   - Grant calendar permissions
   - Wait for sync to complete

4. **Switch Views**:
   - From Calendar: Menu → "List View"
   - From List: Tap "Calendar" button

### For Admins

Admins continue to use the existing appointment creation flow:

1. Navigate to "Admin Dashboard"
2. Tap "New Class" (+ button)
3. Fill in appointment details
4. Submit

Teachers will automatically see new appointments in their calendar.

## Technical Details

### Components

- **TeacherCalendarScreen**: Main calendar view component
- **GoogleCalendarService**: Handles Google Calendar API integration
- **AppointmentService**: Manages appointment data fetching

### Dependencies

```json
{
  "react-native-calendars": "^1.1307.0",
  "@react-native-google-signin/google-signin": "^13.1.0"
}
```

### API Endpoints Used

- `GET /appointments/teacher/:teacherId` - Fetch teacher's appointments
- Google Calendar API v3 - Sync events

### Data Flow

```
Teacher Opens Calendar
    ↓
Load Appointments (3 months)
    ↓
Group by Date & Sort by Time
    ↓
Display in Agenda View
    ↓
User Taps "Sync with Google"
    ↓
Sign in to Google (if needed)
    ↓
Batch Create Events (5 at a time)
    ↓
Show Success/Error Message
```

## Customization

### Changing Calendar Theme

Edit `TeacherCalendarScreen.tsx`:

```typescript
theme={{
  agendaDayTextColor: '#2c5f7d',      // Day text color
  agendaTodayColor: '#d4a574',         // Today highlight
  selectedDayBackgroundColor: '#d4a574', // Selected day
  dotColor: '#2c5f7d',                 // Event dot color
  // ... more theme options
}}
```

### Modifying Class Type Colors

Edit the `getClassTypeColor` function in `TeacherCalendarScreen.tsx`:

```typescript
const getClassTypeColor = (classType: string): string => {
  const colors: Record<string, string> = {
    Music: '#YOUR_COLOR',
    // ... add or modify colors
  };
  return colors[classType] || '#757575';
};
```

### Adjusting Sync Batch Size

Edit `GoogleCalendarService.ts`:

```typescript
const batchSize = 5; // Change to your desired batch size
```

## Performance Optimizations

1. **Lazy Loading**: Only loads 3 months of appointments initially
2. **Batch Syncing**: Syncs 5 events at a time to avoid rate limits
3. **Memoization**: Prevents unnecessary re-renders
4. **Efficient Grouping**: Appointments grouped by date for O(1) lookup
5. **Pull to Refresh**: Manual refresh instead of polling

## Accessibility

- **Screen Reader Support**: All interactive elements have labels
- **High Contrast**: Colors meet WCAG AA standards
- **Touch Targets**: Minimum 44x44pt touch areas
- **Keyboard Navigation**: Full keyboard support (web)

## Future Enhancements

### Planned Features

- [ ] Two-way sync (import from Google Calendar)
- [ ] Recurring appointments
- [ ] Appointment conflicts detection
- [ ] Calendar sharing with schools
- [ ] Export to other calendar apps (Apple Calendar, Outlook)
- [ ] Offline mode with local caching
- [ ] Push notifications for upcoming classes
- [ ] Weather integration for outdoor classes
- [ ] Travel time estimates to schools

### Potential Improvements

- [ ] Week view option
- [ ] Month view with event list
- [ ] Search and filter appointments
- [ ] Bulk actions (cancel multiple, reschedule)
- [ ] Calendar templates for recurring schedules
- [ ] Integration with school district calendars
- [ ] Attendance tracking from calendar
- [ ] Class preparation checklist

## Troubleshooting

### Calendar not loading

**Symptoms**: Spinner shows indefinitely
**Cause**: API endpoint not responding or authentication issue
**Solution**:

- Check network connection
- Verify user is authenticated
- Check API endpoint status
- Review console logs for errors

### Google sync fails

**Symptoms**: "Failed to sync" error message
**Cause**: Google Calendar API not configured or credentials invalid
**Solution**:

- Follow [GOOGLE_CALENDAR_SETUP.md](./GOOGLE_CALENDAR_SETUP.md)
- Verify Web Client ID is correct
- Check Google Cloud Console for API status
- Ensure Calendar API is enabled

### Appointments not showing

**Symptoms**: Calendar shows empty dates
**Cause**: No appointments in date range or filter issue
**Solution**:

- Check if appointments exist in admin dashboard
- Verify teacher ID is correct
- Extend date range in `loadAppointments` function
- Check appointment status (cancelled appointments are included)

### Colors not displaying correctly

**Symptoms**: All events same color or wrong colors
**Cause**: Class type not matching color map
**Solution**:

- Verify class type spelling matches exactly
- Check `getClassTypeColor` function
- Add missing class types to color map

## Testing

### Manual Testing Checklist

- [ ] Calendar loads with appointments
- [ ] Dates with appointments show dots
- [ ] Tapping date scrolls to appointments
- [ ] Appointment cards display correctly
- [ ] Status chips show correct colors
- [ ] Pull to refresh works
- [ ] Navigation to details works
- [ ] Google sign-in works
- [ ] Sync completes successfully
- [ ] Events appear in Google Calendar
- [ ] Menu navigation works
- [ ] Switch to list view works
- [ ] Empty states display correctly
- [ ] Loading states display correctly

### Test Data

Use the admin dashboard to create test appointments:

```typescript
// Example test appointment
{
  schoolId: "school-1",
  teacherId: "teacher-1",
  classType: "Music",
  date: "2025-11-25",
  startTime: "10:00",
  endTime: "11:00",
  notes: "Test appointment for calendar"
}
```

## Support

For issues or questions:

1. Check this README
2. Review [GOOGLE_CALENDAR_SETUP.md](./GOOGLE_CALENDAR_SETUP.md)
3. Check console logs for errors
4. Contact development team

## License

Copyright © 2025 BEAR (Building Equity through Arts Resources)
