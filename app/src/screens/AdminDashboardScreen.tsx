import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  RefreshControl,
  Alert,
  Pressable,
  Text,
  ActivityIndicator,
} from 'react-native';
import { FAB } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppointmentService } from '../services/appointment';
import { AuthService } from '../services/auth';
import type { RootStackParamList, Appointment, User } from '../types';
import { format, parseISO, isToday } from 'date-fns';
import {
  getClassTypeColor,
  getClassTypeEmoji,
  getStatusColor,
} from '../config/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'AdminDashboard'>;

export function AdminDashboardScreen({ navigation }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [todayAppointments, setTodayAppointments] = useState<Appointment[]>([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState<
    Appointment[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const currentUser = await AuthService.getCurrentUser();
      setUser(currentUser);

      // Load today's appointments
      const todayResult = await AppointmentService.getTodayAppointments();
      if (todayResult.success && todayResult.data) {
        setTodayAppointments(todayResult.data);
      }

      // Load upcoming appointments
      const upcomingResult = await AppointmentService.getUpcomingAppointments();
      if (upcomingResult.success && upcomingResult.data) {
        setUpcomingAppointments(
          upcomingResult.data.filter((apt) => !isToday(parseISO(apt.date)))
        );
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      Alert.alert('Error', 'Failed to load appointments');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  const handleAppointmentPress = (appointmentId: string) => {
    navigation.navigate('AppointmentDetail', { appointmentId });
  };

  const renderAppointmentCard = (appointment: Appointment) => {
    const appointmentDate = parseISO(appointment.date);
    const dateStr = isToday(appointmentDate)
      ? 'Today'
      : format(appointmentDate, 'MMM dd, yyyy');
    const emoji = getClassTypeEmoji(appointment.classType);
    const classColor = getClassTypeColor(appointment.classType);

    return (
      <Pressable
        key={appointment.id}
        onPress={() => handleAppointmentPress(appointment.id)}
        style={{ marginBottom: 12 }}
      >
        <View
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 16,
            padding: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.06,
            shadowRadius: 8,
            elevation: 2,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <View
              style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: classColor + '20',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ fontSize: 20 }}>{emoji}</Text>
              </View>
              <View style={{ marginLeft: 12, flex: 1 }}>
                <Text
                  style={{ fontSize: 16, fontWeight: 'bold', color: '#2c5f7d' }}
                >
                  {appointment.schoolName}
                </Text>
                <Text style={{ fontSize: 12, color: '#5a6c7d', marginTop: 2 }}>
                  {appointment.classType}
                </Text>
              </View>
            </View>
            <View
              style={{
                paddingHorizontal: 10,
                paddingVertical: 4,
                borderRadius: 8,
                backgroundColor: getStatusColor(appointment.status) + '20',
              }}
            >
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: '600',
                  textTransform: 'capitalize',
                  color: getStatusColor(appointment.status),
                }}
              >
                {appointment.status}
              </Text>
            </View>
          </View>

          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 24, alignItems: 'center' }}>
                <Text style={{ fontSize: 14 }}>👨‍🏫</Text>
              </View>
              <Text style={{ fontSize: 14, color: '#5a6c7d', marginLeft: 8 }}>
                {appointment.teacherName}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 24, alignItems: 'center' }}>
                <Text style={{ fontSize: 14 }}>📅</Text>
              </View>
              <Text style={{ fontSize: 14, color: '#5a6c7d', marginLeft: 8 }}>
                {dateStr}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 24, alignItems: 'center' }}>
                <Text style={{ fontSize: 14 }}>🕐</Text>
              </View>
              <Text style={{ fontSize: 14, color: '#5a6c7d', marginLeft: 8 }}>
                {appointment.startTime} - {appointment.endTime}
              </Text>
            </View>
          </View>

          {appointment.notes && (
            <View
              style={{
                marginTop: 12,
                padding: 12,
                borderRadius: 12,
                backgroundColor: '#e8dcc8',
              }}
            >
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: '600',
                  color: '#2c5f7d',
                  marginBottom: 4,
                }}
              >
                Notes
              </Text>
              <Text style={{ fontSize: 14, color: '#5a6c7d' }}>
                {appointment.notes}
              </Text>
            </View>
          )}
        </View>
      </Pressable>
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
        <View
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <ActivityIndicator size="large" color="#f59e0b" />
          <Text style={{ marginTop: 16, fontSize: 16, color: '#4a4a4a' }}>
            Loading appointments...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: '#f8f6f3' }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View
          style={{
            backgroundColor: '#2c5f7d',
            paddingHorizontal: 20,
            paddingVertical: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <View style={{ flex: 1 }}>
              <Text
                style={{ fontSize: 24, fontWeight: 'bold', color: '#ffffff' }}
              >
                Dashboard
              </Text>
              <Text style={{ fontSize: 14, color: '#e8dcc8', marginTop: 2 }}>
                Welcome back, {user?.name || 'Admin'}
              </Text>
            </View>
            <Pressable
              onPress={() => navigation.navigate('SchoolManagement')}
              style={{
                paddingHorizontal: 16,
                paddingVertical: 10,
                borderRadius: 12,
                backgroundColor: '#d4a574',
              }}
            >
              <Text
                style={{ color: '#2c3e50', fontSize: 14, fontWeight: '600' }}
              >
                Schools
              </Text>
            </Pressable>
          </View>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor="#f59e0b"
            />
          }
        >
          {/* Stats Cards */}
          <View style={{ flexDirection: 'row', gap: 12, marginBottom: 20 }}>
            <View
              style={{
                flex: 1,
                backgroundColor: '#ffffff',
                borderRadius: 16,
                padding: 20,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.08,
                shadowRadius: 8,
                elevation: 3,
                borderLeftWidth: 4,
                borderLeftColor: '#2c5f7d',
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: '#e8dcc8',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 8,
                }}
              >
                <Text style={{ fontSize: 20 }}>📅</Text>
              </View>
              <Text
                style={{
                  fontSize: 32,
                  fontWeight: 'bold',
                  color: '#2c5f7d',
                  marginBottom: 4,
                }}
              >
                {todayAppointments.length}
              </Text>
              <Text style={{ fontSize: 14, color: '#5a6c7d' }}>
                Today's Classes
              </Text>
            </View>

            <View
              style={{
                flex: 1,
                backgroundColor: '#ffffff',
                borderRadius: 16,
                padding: 20,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.08,
                shadowRadius: 8,
                elevation: 3,
                borderLeftWidth: 4,
                borderLeftColor: '#5a8ca8',
              }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: '#e8dcc8',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 8,
                }}
              >
                <Text style={{ fontSize: 20 }}>📆</Text>
              </View>
              <Text
                style={{
                  fontSize: 32,
                  fontWeight: 'bold',
                  color: '#5a8ca8',
                  marginBottom: 4,
                }}
              >
                {upcomingAppointments.length}
              </Text>
              <Text style={{ fontSize: 14, color: '#5a6c7d' }}>Upcoming</Text>
            </View>
          </View>

          {/* Today's Schedule */}
          <View style={{ marginBottom: 24 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: '#2c5f7d',
                marginBottom: 12,
              }}
            >
              Today's Schedule
            </Text>
            {todayAppointments.length === 0 ? (
              <View
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 16,
                  padding: 32,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 4,
                  elevation: 2,
                }}
              >
                <Text
                  style={{
                    textAlign: 'center',
                    fontSize: 14,
                    color: '#a3a3a3',
                  }}
                >
                  No classes scheduled for today
                </Text>
              </View>
            ) : (
              todayAppointments.map(renderAppointmentCard)
            )}
          </View>

          {/* Upcoming Classes */}
          <View>
            <Text
              style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: '#1a1a1a',
                marginBottom: 12,
              }}
            >
              Upcoming Classes
            </Text>
            {upcomingAppointments.length === 0 ? (
              <View
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 16,
                  padding: 32,
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.05,
                  shadowRadius: 4,
                  elevation: 2,
                }}
              >
                <Text
                  style={{
                    textAlign: 'center',
                    fontSize: 14,
                    color: '#a3a3a3',
                  }}
                >
                  No upcoming classes
                </Text>
              </View>
            ) : (
              upcomingAppointments.slice(0, 5).map(renderAppointmentCard)
            )}
          </View>
        </ScrollView>

        <FAB
          icon="plus"
          label="New Class"
          style={{
            position: 'absolute',
            bottom: 20,
            right: 20,
            backgroundColor: '#d4a574',
            zIndex: 999,
          }}
          onPress={() => navigation.navigate('CreateAppointment', {})}
        />
      </SafeAreaView>
    </View>
  );
}
