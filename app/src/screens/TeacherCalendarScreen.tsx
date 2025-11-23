import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { View, StyleSheet, Alert, ScrollView, Platform } from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import {
  Text,
  Card,
  Button,
  FAB,
  ActivityIndicator,
  Chip,
  IconButton,
  Menu,
  Divider as PaperDivider,
  Modal,
  Portal,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppointmentService } from '../services/appointment';
import { GoogleCalendarService } from '../services/googleCalendar';
import { AuthService } from '../services/auth';
import type { RootStackParamList, Appointment, User } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'TeacherCalendar'>;

interface AgendaItems {
  [date: string]: Appointment[];
}

type ViewMode = 'month' | 'week' | 'day';

export function TeacherCalendarScreen({ navigation }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [appointments, setAppointments] = useState<AgendaItems>({});
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [syncingGoogle, setSyncingGoogle] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const [itemsKey, setItemsKey] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [dateModalVisible, setDateModalVisible] = useState(false);
  const [clickedDate, setClickedDate] = useState<string>('');

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const currentUser = await AuthService.getCurrentUser();
      setUser(currentUser);

      if (currentUser?.id) {
        await loadAppointments(currentUser.id);
      }
    } catch (error) {
      console.error('Failed to load initial data:', error);
      Alert.alert('Error', 'Failed to load calendar data');
    }
  };

  const loadAppointments = async (teacherId: string) => {
    setLoading(true);
    try {
      // Load appointments for the next 3 months
      const today = new Date();
      const threeMonthsLater = new Date(today);
      threeMonthsLater.setMonth(today.getMonth() + 3);

      const result = await AppointmentService.getTeacherAppointments(
        teacherId,
        today.toISOString().split('T')[0],
        threeMonthsLater.toISOString().split('T')[0]
      );

      if (result.success && result.data) {
        // Group appointments by date
        const grouped: AgendaItems = {};

        result.data.forEach((apt) => {
          if (!grouped[apt.date]) {
            grouped[apt.date] = [];
          }
          grouped[apt.date].push(apt);
        });

        // Sort appointments by start time for each date
        Object.keys(grouped).forEach((date) => {
          grouped[date].sort((a, b) => a.startTime.localeCompare(b.startTime));
        });

        setAppointments(grouped);
        setItemsKey((prev) => prev + 1); // Force Agenda to re-render
      }
    } catch (error) {
      console.error('Failed to load appointments:', error);
      Alert.alert('Error', 'Failed to load appointments');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    if (user?.id) {
      loadAppointments(user.id);
    }
  }, [user]);

  const syncWithGoogleCalendar = async () => {
    setSyncingGoogle(true);
    setMenuVisible(false);

    try {
      // Initialize Google Sign-In
      GoogleCalendarService.configure();

      const signInResult = await GoogleCalendarService.signIn();
      if (!signInResult.success) {
        Alert.alert(
          'Error',
          signInResult.error || 'Failed to sign in to Google'
        );
        return;
      }

      // Get all appointments
      const allAppointments = Object.values(appointments).flat();

      if (allAppointments.length === 0) {
        Alert.alert('Info', 'No appointments to sync');
        return;
      }

      const result =
        await GoogleCalendarService.syncAppointments(allAppointments);

      if (result.success) {
        Alert.alert(
          'Success',
          `Successfully synced ${allAppointments.length} appointments to Google Calendar!`,
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert(
          'Error',
          result.error || 'Failed to sync with Google Calendar'
        );
      }
    } catch (error: any) {
      console.error('Google Calendar sync error:', error);
      Alert.alert(
        'Error',
        error.message || 'Failed to sync with Google Calendar'
      );
    } finally {
      setSyncingGoogle(false);
    }
  };

  const getClassTypeColor = (classType: string): string => {
    const colors: Record<string, string> = {
      Music: '#9C27B0',
      'Visual Arts': '#FF5722',
      'Dance + Movement': '#E91E63',
      'Media Arts': '#3F51B5',
      'Wellness + SEL': '#4CAF50',
      Tutoring: '#2196F3',
      Animation: '#FF9800',
      Drama: '#F44336',
      STEM: '#00BCD4',
      'Fashion Design': '#9E9E9E',
      Cooking: '#FF6F00',
      Sports: '#8BC34A',
      Shooting: '#607D8B',
      Archery: '#795548',
    };
    return colors[classType] || '#757575';
  };

  const getClassTypeIcon = (classType: string): string => {
    const icons: Record<string, string> = {
      Music: '🎵',
      'Visual Arts': '🎨',
      'Dance + Movement': '💃',
      'Media Arts': '🎬',
      'Wellness + SEL': '🧘',
      Tutoring: '📚',
      Animation: '🎞️',
      Drama: '🎭',
      STEM: '🔬',
      'Fashion Design': '👗',
      Cooking: '👨‍🍳',
      Sports: '⚽',
      Shooting: '🎯',
      Archery: '🏹',
    };
    return icons[classType] || '📚';
  };

  const markedDates = useMemo(() => {
    const marked: any = {};

    Object.keys(appointments).forEach((date) => {
      marked[date] = {
        marked: true,
        dotColor: '#2c5f7d',
        selected: date === selectedDate,
        selectedColor: '#d4a574',
        selectedTextColor: '#ffffff',
      };
    });

    // Mark today
    const today = new Date().toISOString().split('T')[0];
    if (!marked[today]) {
      marked[today] = {
        marked: false,
      };
    }

    marked[today].selected = today === selectedDate;
    marked[today].selectedColor = '#d4a574';
    marked[today].today = true;
    marked[today].todayTextColor = '#d4a574';

    return marked;
  }, [appointments, selectedDate]);

  const renderAppointment = (appointment: Appointment) => {
    const statusColors: Record<string, string> = {
      scheduled: '#2196F3',
      completed: '#4CAF50',
      cancelled: '#F44336',
    };

    return (
      <Card
        key={appointment.id}
        style={[
          styles.appointmentCard,
          {
            borderLeftColor: getClassTypeColor(appointment.classType),
            borderLeftWidth: 6,
          },
        ]}
        onPress={() =>
          navigation.navigate('AppointmentDetail', {
            appointmentId: appointment.id,
          })
        }
      >
        <Card.Content>
          <View style={styles.appointmentHeader}>
            <View style={styles.classTypeContainer}>
              <Text style={styles.classTypeIcon}>
                {getClassTypeIcon(appointment.classType)}
              </Text>
              <Text variant="titleMedium" style={styles.appointmentTitle}>
                {appointment.classType}
              </Text>
            </View>
          </View>

          <Chip
            style={[
              styles.statusChip,
              { backgroundColor: statusColors[appointment.status] },
            ]}
            textStyle={styles.chipText}
            compact
          >
            {appointment.status.charAt(0).toUpperCase() +
              appointment.status.slice(1)}
          </Chip>

          <View style={styles.appointmentDetails}>
            <View style={styles.detailRow}>
              <Text style={styles.detailIcon}>🕐</Text>
              <Text variant="bodyMedium" style={styles.detailText}>
                {appointment.startTime} - {appointment.endTime}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailIcon}>🏫</Text>
              <Text variant="bodyMedium" style={styles.detailText}>
                {appointment.schoolName}
              </Text>
            </View>

            {appointment.notes && (
              <View style={styles.detailRow}>
                <Text style={styles.detailIcon}>📝</Text>
                <Text
                  variant="bodySmall"
                  style={styles.notesText}
                  numberOfLines={2}
                >
                  {appointment.notes}
                </Text>
              </View>
            )}
          </View>

          <View style={styles.cardActions}>
            <Button
              mode="text"
              icon="map-marker"
              onPress={() => {
                /* TODO: Open maps */
              }}
              compact
            >
              Directions
            </Button>
            <Button
              mode="text"
              icon="information"
              onPress={() =>
                navigation.navigate('AppointmentDetail', {
                  appointmentId: appointment.id,
                })
              }
              compact
            >
              Details
            </Button>
          </View>
        </Card.Content>
      </Card>
    );
  };

  const formatDateHeader = (dateStr: string): string => {
    const date = new Date(dateStr);
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    if (dateStr === today) {
      return 'Today';
    } else if (dateStr === tomorrowStr) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      });
    }
  };

  const getWeekDates = (date: string): string[] => {
    const current = new Date(date);
    const dayOfWeek = current.getDay();
    const startOfWeek = new Date(current);
    startOfWeek.setDate(current.getDate() - dayOfWeek);

    const weekDates: string[] = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      weekDates.push(day.toISOString().split('T')[0]);
    }
    return weekDates;
  };

  const getWeekAppointments = (): Appointment[] => {
    const weekDates = getWeekDates(selectedDate);
    const weekAppts: Appointment[] = [];

    weekDates.forEach((date) => {
      if (appointments[date]) {
        weekAppts.push(...appointments[date]);
      }
    });

    return weekAppts.sort((a, b) => {
      const dateCompare = a.date.localeCompare(b.date);
      if (dateCompare !== 0) return dateCompare;
      return a.startTime.localeCompare(b.startTime);
    });
  };

  const getDayAppointments = (): Appointment[] => {
    return appointments[selectedDate] || [];
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#2c5f7d" />
          <Text style={styles.loadingText}>Loading calendar...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text variant="headlineMedium" style={styles.headerTitle}>
            My Calendar
          </Text>
          <Text variant="bodySmall" style={styles.headerSubtitle}>
            {user?.name || 'Teacher'}
          </Text>
        </View>
        <View style={styles.headerActions}>
          <View style={styles.viewModeToggle}>
            <Button
              mode={viewMode === 'day' ? 'contained' : 'outlined'}
              onPress={() => setViewMode('day')}
              compact
              style={styles.viewModeButton}
            >
              Day
            </Button>
            <Button
              mode={viewMode === 'week' ? 'contained' : 'outlined'}
              onPress={() => setViewMode('week')}
              compact
              style={styles.viewModeButton}
            >
              Week
            </Button>
            <Button
              mode={viewMode === 'month' ? 'contained' : 'outlined'}
              onPress={() => setViewMode('month')}
              compact
              style={styles.viewModeButton}
            >
              Month
            </Button>
          </View>
          <Menu
            visible={menuVisible}
            onDismiss={() => setMenuVisible(false)}
            anchor={
              <IconButton
                icon="dots-vertical"
                size={24}
                onPress={() => setMenuVisible(true)}
              />
            }
          >
            {Platform.OS === 'web' && (
              <>
                <Menu.Item
                  onPress={syncWithGoogleCalendar}
                  title="Sync with Google Calendar"
                  leadingIcon="google"
                  disabled={syncingGoogle}
                />
                <PaperDivider />
              </>
            )}
            <Menu.Item
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate('TeacherSchedule');
              }}
              title="List View"
              leadingIcon="format-list-bulleted"
            />
          </Menu>
        </View>
      </View>

      <View style={styles.calendarContainer}>
        <Calendar
          current={selectedDate}
          onDayPress={(day: DateData) => {
            setSelectedDate(day.dateString);
            // If date has appointments, show modal
            if (
              appointments[day.dateString] &&
              appointments[day.dateString].length > 0
            ) {
              setClickedDate(day.dateString);
              setDateModalVisible(true);
            }
          }}
          markedDates={markedDates}
          theme={{
            selectedDayBackgroundColor: '#d4a574',
            selectedDayTextColor: '#ffffff',
            todayTextColor: '#d4a574',
            dayTextColor: '#1a1a1a',
            textDisabledColor: '#d9d9d9',
            monthTextColor: '#2c5f7d',
            textDayFontFamily: 'System',
            textMonthFontFamily: 'System',
            textDayHeaderFontFamily: 'System',
            textDayFontSize: 16,
            textMonthFontSize: 18,
            textDayHeaderFontSize: 14,
            backgroundColor: '#f8f6f3',
            calendarBackground: '#ffffff',
            textSectionTitleColor: '#2c5f7d',
            dotColor: '#2c5f7d',
          }}
        />

        <View style={styles.legend}>
          <Text variant="bodySmall" style={styles.legendText}>
            💡 Tip: Click on any date with a dot to see all events for that day
          </Text>
        </View>
      </View>

      <ScrollView style={styles.appointmentsList}>
        {viewMode === 'month' && (
          <>
            {selectedDate &&
            appointments[selectedDate] &&
            appointments[selectedDate].length > 0 ? (
              <>
                <Text variant="titleLarge" style={styles.dateHeader}>
                  {formatDateHeader(selectedDate)}
                </Text>
                {appointments[selectedDate].map((appointment) =>
                  renderAppointment(appointment)
                )}
              </>
            ) : (
              <View style={styles.emptyDate}>
                <Text style={styles.emptyDateIcon}>📅</Text>
                <Text variant="bodyMedium" style={styles.emptyDateText}>
                  No classes scheduled for this day
                </Text>
              </View>
            )}
          </>
        )}

        {viewMode === 'week' && (
          <>
            <Text variant="titleLarge" style={styles.dateHeader}>
              Week of {formatDateHeader(getWeekDates(selectedDate)[0])}
            </Text>
            {getWeekAppointments().length > 0 ? (
              getWeekAppointments().map((appointment) => (
                <View key={appointment.id}>
                  <Text variant="titleSmall" style={styles.weekDayHeader}>
                    {formatDateHeader(appointment.date)}
                  </Text>
                  {renderAppointment(appointment)}
                </View>
              ))
            ) : (
              <View style={styles.emptyDate}>
                <Text style={styles.emptyDateIcon}>📅</Text>
                <Text variant="bodyMedium" style={styles.emptyDateText}>
                  No classes scheduled this week
                </Text>
              </View>
            )}
          </>
        )}

        {viewMode === 'day' && (
          <>
            <Text variant="titleLarge" style={styles.dateHeader}>
              {formatDateHeader(selectedDate)}
            </Text>
            {getDayAppointments().length > 0 ? (
              getDayAppointments().map((appointment) =>
                renderAppointment(appointment)
              )
            ) : (
              <View style={styles.emptyDate}>
                <Text style={styles.emptyDateIcon}>📅</Text>
                <Text variant="bodyMedium" style={styles.emptyDateText}>
                  No classes scheduled for this day
                </Text>
              </View>
            )}
          </>
        )}
      </ScrollView>

      {syncingGoogle && (
        <View style={styles.syncingOverlay}>
          <Card style={styles.syncingCard}>
            <Card.Content style={styles.syncingContent}>
              <ActivityIndicator size="large" color="#2c5f7d" />
              <Text variant="titleMedium" style={styles.syncingText}>
                Syncing with Google Calendar...
              </Text>
            </Card.Content>
          </Card>
        </View>
      )}

      {/* Date Events Modal */}
      <Portal>
        <Modal
          visible={dateModalVisible}
          onDismiss={() => setDateModalVisible(false)}
          contentContainerStyle={styles.dateModalContainer}
        >
          <View style={styles.dateModalContent}>
            <View style={styles.dateModalHeader}>
              <Text variant="headlineSmall" style={styles.dateModalTitle}>
                {clickedDate && formatDateHeader(clickedDate)}
              </Text>
              <IconButton
                icon="close"
                size={24}
                onPress={() => setDateModalVisible(false)}
              />
            </View>

            <PaperDivider style={styles.modalDivider} />

            <ScrollView style={styles.dateModalScroll}>
              {clickedDate &&
                appointments[clickedDate] &&
                appointments[clickedDate].map((appointment) => (
                  <Card
                    key={appointment.id}
                    style={[
                      styles.dateModalCard,
                      {
                        borderLeftColor: getClassTypeColor(
                          appointment.classType
                        ),
                        borderLeftWidth: 4,
                      },
                    ]}
                    onPress={() => {
                      setDateModalVisible(false);
                      navigation.navigate('AppointmentDetail', {
                        appointmentId: appointment.id,
                      });
                    }}
                  >
                    <Card.Content>
                      <View style={styles.dateModalCardHeader}>
                        <Text style={styles.classTypeIcon}>
                          {getClassTypeIcon(appointment.classType)}
                        </Text>
                        <Text
                          variant="titleMedium"
                          style={styles.dateModalCardTitle}
                        >
                          {appointment.classType}
                        </Text>
                      </View>

                      <View style={styles.dateModalCardDetails}>
                        <Text
                          variant="bodySmall"
                          style={styles.dateModalCardTime}
                        >
                          🕐 {appointment.startTime} - {appointment.endTime}
                        </Text>
                        <Text
                          variant="bodySmall"
                          style={styles.dateModalCardSchool}
                        >
                          🏫 {appointment.schoolName}
                        </Text>
                      </View>

                      <Chip
                        style={[
                          styles.dateModalChip,
                          {
                            backgroundColor:
                              appointment.status === 'completed'
                                ? '#4CAF50'
                                : '#2196F3',
                          },
                        ]}
                        textStyle={styles.chipText}
                        compact
                      >
                        {appointment.status.charAt(0).toUpperCase() +
                          appointment.status.slice(1)}
                      </Chip>
                    </Card.Content>
                  </Card>
                ))}
            </ScrollView>
          </View>
        </Modal>
      </Portal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f6f3',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    color: '#2c5f7d',
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#5a6c7d',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  viewModeToggle: {
    flexDirection: 'row',
    gap: 4,
  },
  viewModeButton: {
    minWidth: 60,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#5a6c7d',
  },
  appointmentCard: {
    marginRight: 16,
    marginTop: 16,
    marginBottom: 8,
    backgroundColor: '#ffffff',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  appointmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  classTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  classTypeIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  appointmentTitle: {
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  statusChip: {
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  chipText: {
    color: '#ffffff',
    fontSize: Platform.OS === 'android' ? 9 : 8,
    fontWeight: '600',
    lineHeight: Platform.OS === 'android' ? 12 : 10,
  },
  appointmentDetails: {
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailIcon: {
    fontSize: 16,
    marginRight: 8,
    width: 20,
  },
  detailText: {
    color: '#2c5f7d',
    flex: 1,
  },
  notesText: {
    color: '#757575',
    fontStyle: 'italic',
    flex: 1,
  },
  cardActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 8,
  },
  calendarContainer: {
    backgroundColor: '#ffffff',
    paddingBottom: 8,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f8f6f3',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  legendTitle: {
    color: '#5a6c7d',
    fontWeight: 'bold',
    marginRight: 12,
  },
  legendItems: {
    flexDirection: 'row',
    gap: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 20,
    height: 20,
    borderRadius: 4,
  },
  legendText: {
    color: '#5a6c7d',
    fontSize: 12,
  },
  appointmentsList: {
    flex: 1,
    backgroundColor: '#f8f6f3',
  },
  dateHeader: {
    padding: 16,
    paddingBottom: 8,
    color: '#2c5f7d',
    fontWeight: 'bold',
  },
  weekDayHeader: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
    color: '#5a6c7d',
    fontWeight: '600',
    backgroundColor: '#f0f0f0',
  },
  emptyDate: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  emptyDateIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyDateText: {
    color: '#a3a3a3',
    textAlign: 'center',
  },
  syncingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  syncingCard: {
    width: '80%',
    maxWidth: 300,
  },
  syncingContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  syncingText: {
    marginTop: 16,
    color: '#2c5f7d',
    textAlign: 'center',
  },
  dateModalContainer: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    maxHeight: '80%',
  },
  dateModalContent: {
    padding: 20,
  },
  dateModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateModalTitle: {
    fontWeight: 'bold',
    flex: 1,
    color: '#2c5f7d',
  },
  modalDivider: {
    marginVertical: 12,
  },
  dateModalScroll: {
    maxHeight: 400,
  },
  dateModalCard: {
    marginBottom: 12,
    backgroundColor: '#fff',
    elevation: 2,
  },
  dateModalCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  dateModalCardTitle: {
    fontWeight: 'bold',
    flex: 1,
  },
  dateModalCardDetails: {
    marginBottom: 8,
  },
  dateModalCardTime: {
    color: '#666',
    marginBottom: 4,
  },
  dateModalCardSchool: {
    color: '#666',
  },
  dateModalChip: {
    alignSelf: 'flex-start',
  },
});
