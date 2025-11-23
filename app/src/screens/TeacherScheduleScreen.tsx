import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert,
  Platform,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  Chip,
  Avatar,
  ActivityIndicator,
  Divider,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppointmentService } from '../services/appointment';
import { AuthService } from '../services/auth';
import type { RootStackParamList, Appointment, User } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'TeacherSchedule'>;

type ListViewMode = 'today' | 'week' | 'month';

export function TeacherScheduleScreen({ navigation }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [todayAppointments, setTodayAppointments] = useState<Appointment[]>([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState<
    Appointment[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<ListViewMode>('today');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (user?.id) {
      loadData();
    }
  }, [viewMode]);

  const loadData = async () => {
    try {
      const currentUser = await AuthService.getCurrentUser();
      setUser(currentUser);

      if (!currentUser?.id) {
        Alert.alert('Error', 'User not found');
        return;
      }

      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];

      if (viewMode === 'today') {
        // Load today's appointments
        const todayResult = await AppointmentService.getTodayAppointments(
          currentUser.id
        );
        if (todayResult.success && todayResult.data) {
          setTodayAppointments(todayResult.data);
        }

        // Load upcoming appointments (next 7 days)
        const nextWeek = new Date(today);
        nextWeek.setDate(today.getDate() + 7);
        const upcomingResult = await AppointmentService.getTeacherAppointments(
          currentUser.id,
          todayStr,
          nextWeek.toISOString().split('T')[0]
        );
        if (upcomingResult.success && upcomingResult.data) {
          const upcoming = upcomingResult.data.filter(
            (apt) => apt.date !== todayStr
          );
          setUpcomingAppointments(upcoming);
        }
      } else if (viewMode === 'week') {
        // Load this week's appointments (7 days)
        const weekEnd = new Date(today);
        weekEnd.setDate(today.getDate() + 6);
        const weekResult = await AppointmentService.getTeacherAppointments(
          currentUser.id,
          todayStr,
          weekEnd.toISOString().split('T')[0]
        );
        if (weekResult.success && weekResult.data) {
          setUpcomingAppointments(weekResult.data);
        }
        setTodayAppointments([]);
      } else if (viewMode === 'month') {
        // Load this month's appointments
        const monthEnd = new Date(today);
        monthEnd.setMonth(today.getMonth() + 1);
        const monthResult = await AppointmentService.getTeacherAppointments(
          currentUser.id,
          todayStr,
          monthEnd.toISOString().split('T')[0]
        );
        if (monthResult.success && monthResult.data) {
          setUpcomingAppointments(monthResult.data);
        }
        setTodayAppointments([]);
      }
    } catch (error) {
      console.error('Failed to load schedule:', error);
      Alert.alert('Error', 'Failed to load your schedule');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleCompleteClass = async (appointmentId: string) => {
    Alert.alert('Complete Class', 'Mark this class as completed?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Complete',
        onPress: async () => {
          const result =
            await AppointmentService.completeAppointment(appointmentId);
          if (result.success) {
            Alert.alert('Success', 'Class marked as completed');
            loadData();
          } else {
            Alert.alert('Error', result.error || 'Failed to update class');
          }
        },
      },
    ]);
  };

  const getClassTypeColor = (classType: string): string => {
    const colors: Record<string, string> = {
      Shooting: '#2196F3',
      Archery: '#4CAF50',
      Sports: '#FF9800',
      Other: '#9C27B0',
    };
    return colors[classType] || '#757575';
  };

  const getClassTypeIcon = (classType: string): string => {
    const icons: Record<string, string> = {
      Shooting: '🎯',
      Archery: '🏹',
      Sports: '⚽',
      Other: '📚',
    };
    return icons[classType] || '📚';
  };

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (dateStr === today.toISOString().split('T')[0]) {
      return 'Today';
    } else if (dateStr === tomorrow.toISOString().split('T')[0]) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
    }
  };

  const renderAppointmentCard = (
    appointment: Appointment,
    showCompleteButton: boolean = false
  ) => {
    return (
      <Card
        key={appointment.id}
        style={[
          styles.appointmentCard,
          {
            borderLeftColor: getClassTypeColor(appointment.classType),
            borderLeftWidth: 4,
          },
        ]}
      >
        <Card.Content>
          <View style={styles.cardHeader}>
            <View style={styles.classTypeContainer}>
              <Text style={styles.classTypeIcon}>
                {getClassTypeIcon(appointment.classType)}
              </Text>
              <Text variant="titleLarge" style={styles.classTypeText}>
                {appointment.classType} Class
              </Text>
            </View>
          </View>

          <Chip
            style={[
              styles.statusChip,
              {
                backgroundColor:
                  appointment.status === 'completed' ? '#4CAF50' : '#2196F3',
              },
            ]}
            textStyle={styles.chipText}
            compact
          >
            {appointment.status.charAt(0).toUpperCase() +
              appointment.status.slice(1)}
          </Chip>

          <Divider style={styles.divider} />

          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Avatar.Icon size={32} icon="school" style={styles.infoIcon} />
              <View style={styles.infoTextContainer}>
                <Text variant="bodySmall" style={styles.infoLabel}>
                  School
                </Text>
                <Text variant="bodyLarge" style={styles.infoValue}>
                  {appointment.schoolName}
                </Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Avatar.Icon size={32} icon="calendar" style={styles.infoIcon} />
              <View style={styles.infoTextContainer}>
                <Text variant="bodySmall" style={styles.infoLabel}>
                  Date
                </Text>
                <Text variant="bodyLarge" style={styles.infoValue}>
                  {formatDate(appointment.date)}
                </Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <Avatar.Icon
                size={32}
                icon="clock-outline"
                style={styles.infoIcon}
              />
              <View style={styles.infoTextContainer}>
                <Text variant="bodySmall" style={styles.infoLabel}>
                  Time
                </Text>
                <Text variant="bodyLarge" style={styles.infoValue}>
                  {appointment.startTime} - {appointment.endTime}
                </Text>
              </View>
            </View>
          </View>

          {appointment.notes && (
            <View style={styles.notesContainer}>
              <Text variant="bodySmall" style={styles.notesLabel}>
                📝 Notes:
              </Text>
              <Text variant="bodyMedium" style={styles.notesText}>
                {appointment.notes}
              </Text>
            </View>
          )}

          {showCompleteButton && appointment.status === 'scheduled' && (
            <Button
              mode="contained"
              onPress={() => handleCompleteClass(appointment.id)}
              style={styles.completeButton}
              icon="check-circle"
            >
              Mark as Complete
            </Button>
          )}

          <View style={styles.actionButtons}>
            <Button
              mode="outlined"
              onPress={() => {
                /* TODO: Open maps */
              }}
              icon="map-marker"
              style={styles.actionButton}
            >
              Directions
            </Button>
            <Button
              mode="outlined"
              onPress={() =>
                navigation.navigate('AppointmentDetail', {
                  appointmentId: appointment.id,
                })
              }
              icon="information"
              style={styles.actionButton}
            >
              Details
            </Button>
          </View>
        </Card.Content>
      </Card>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Loading your schedule...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.headerTop}>
          <View>
            <Text variant="headlineMedium" style={styles.headerTitle}>
              My Schedule
            </Text>
            <Text variant="bodyMedium" style={styles.headerSubtitle}>
              {user?.name || 'Teacher'}
            </Text>
          </View>
          <Button
            mode="contained"
            icon="calendar-month"
            onPress={() => navigation.navigate('TeacherCalendar')}
            style={styles.calendarButton}
            compact
          >
            Calendar
          </Button>
        </View>

        <View style={styles.viewModeToggle}>
          <Button
            mode={viewMode === 'today' ? 'contained' : 'outlined'}
            onPress={() => setViewMode('today')}
            compact
            style={styles.viewModeButton}
          >
            Today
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
      </View>

      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Today's Classes - Only show in 'today' mode */}
        {viewMode === 'today' && (
          <View style={styles.section}>
            <Text variant="titleLarge" style={styles.sectionTitle}>
              📅 Today's Classes
            </Text>
            {todayAppointments.length === 0 ? (
              <Card style={styles.emptyCard}>
                <Card.Content>
                  <Text variant="bodyLarge" style={styles.emptyText}>
                    🎉 No classes scheduled for today
                  </Text>
                  <Text variant="bodySmall" style={styles.emptySubtext}>
                    Enjoy your day off!
                  </Text>
                </Card.Content>
              </Card>
            ) : (
              todayAppointments.map((apt) => renderAppointmentCard(apt, true))
            )}
          </View>
        )}

        {/* Upcoming/Week/Month Classes */}
        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            {viewMode === 'today' && '📆 Upcoming Classes (Next 7 Days)'}
            {viewMode === 'week' && "📆 This Week's Classes"}
            {viewMode === 'month' && "📆 This Month's Classes"}
          </Text>
          {upcomingAppointments.length === 0 ? (
            <Card style={styles.emptyCard}>
              <Card.Content>
                <Text variant="bodyLarge" style={styles.emptyText}>
                  {viewMode === 'today' && 'No upcoming classes'}
                  {viewMode === 'week' && 'No classes this week'}
                  {viewMode === 'month' && 'No classes this month'}
                </Text>
              </Card.Content>
            </Card>
          ) : (
            upcomingAppointments.map((apt) => renderAppointmentCard(apt, false))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
  },
  headerContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingBottom: 12,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#666',
    marginTop: 4,
  },
  viewModeToggle: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  viewModeButton: {
    flex: 1,
  },
  calendarButton: {
    backgroundColor: '#d4a574',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  appointmentCard: {
    marginBottom: 16,
    backgroundColor: '#fff',
    elevation: 2,
  },
  cardHeader: {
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
    fontSize: 32,
    marginRight: 8,
  },
  classTypeText: {
    fontWeight: 'bold',
  },
  statusChip: {
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  chipText: {
    color: '#fff',
    fontSize: Platform.OS === 'android' ? 9 : 8,
    lineHeight: Platform.OS === 'android' ? 12 : 10,
    fontWeight: '600',
  },
  divider: {
    marginVertical: 12,
  },
  infoSection: {
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    marginRight: 12,
    backgroundColor: '#f0f0f0',
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    color: '#666',
    marginBottom: 2,
  },
  infoValue: {
    fontWeight: '500',
  },
  notesContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#FFF9C4',
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#FBC02D',
  },
  notesLabel: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  notesText: {
    color: '#333',
  },
  completeButton: {
    marginTop: 16,
    backgroundColor: '#4CAF50',
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  actionButton: {
    flex: 1,
  },
  emptyCard: {
    backgroundColor: '#fff',
    padding: 16,
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginBottom: 4,
  },
  emptySubtext: {
    textAlign: 'center',
    color: '#bbb',
  },
});
