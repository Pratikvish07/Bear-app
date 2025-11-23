import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert, Platform } from 'react-native';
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
import type { RootStackParamList, Appointment } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'AppointmentDetail'>;

export function AppointmentDetailScreen({ navigation, route }: Props) {
  const { appointmentId } = route.params;
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAppointment();
  }, [appointmentId]);

  const loadAppointment = async () => {
    try {
      const result = await AppointmentService.getAppointmentById(appointmentId);
      if (result.success && result.data) {
        setAppointment(result.data);
      } else {
        Alert.alert('Error', result.error || 'Failed to load appointment');
        navigation.goBack();
      }
    } catch (error) {
      console.error('Failed to load appointment:', error);
      Alert.alert('Error', 'An unexpected error occurred');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancel Appointment',
      'Are you sure you want to cancel this appointment?',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            const result =
              await AppointmentService.cancelAppointment(appointmentId);
            if (result.success) {
              Alert.alert('Success', 'Appointment cancelled', [
                { text: 'OK', onPress: () => navigation.goBack() },
              ]);
            } else {
              Alert.alert(
                'Error',
                result.error || 'Failed to cancel appointment'
              );
            }
          },
        },
      ]
    );
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Appointment',
      'Are you sure you want to delete this appointment? This action cannot be undone.',
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Delete',
          style: 'destructive',
          onPress: async () => {
            const result =
              await AppointmentService.deleteAppointment(appointmentId);
            if (result.success) {
              Alert.alert('Success', 'Appointment deleted', [
                { text: 'OK', onPress: () => navigation.goBack() },
              ]);
            } else {
              Alert.alert(
                'Error',
                result.error || 'Failed to delete appointment'
              );
            }
          },
        },
      ]
    );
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

  const getStatusColor = (status: string): string => {
    const colors: Record<string, string> = {
      scheduled: '#2196F3',
      completed: '#4CAF50',
      cancelled: '#F44336',
    };
    return colors[status] || '#757575';
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Loading appointment...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!appointment) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text>Appointment not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.header}>
              <Chip
                icon="book-education"
                style={[
                  styles.classTypeChip,
                  { backgroundColor: getClassTypeColor(appointment.classType) },
                ]}
                textStyle={styles.chipText}
              >
                {appointment.classType}
              </Chip>
              <Chip
                style={[
                  styles.statusChip,
                  { backgroundColor: getStatusColor(appointment.status) },
                ]}
                textStyle={styles.chipText}
              >
                {appointment.status}
              </Chip>
            </View>

            <Text variant="headlineMedium" style={styles.title}>
              {appointment.classType} Class
            </Text>

            <Divider style={styles.divider} />

            <View style={styles.detailSection}>
              <View style={styles.detailRow}>
                <Avatar.Icon
                  size={40}
                  icon="school"
                  style={styles.detailIcon}
                />
                <View style={styles.detailTextContainer}>
                  <Text variant="bodySmall" style={styles.detailLabel}>
                    School
                  </Text>
                  <Text variant="titleMedium" style={styles.detailValue}>
                    {appointment.schoolName}
                  </Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <Avatar.Icon
                  size={40}
                  icon="account"
                  style={styles.detailIcon}
                />
                <View style={styles.detailTextContainer}>
                  <Text variant="bodySmall" style={styles.detailLabel}>
                    Teacher
                  </Text>
                  <Text variant="titleMedium" style={styles.detailValue}>
                    {appointment.teacherName}
                  </Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <Avatar.Icon
                  size={40}
                  icon="calendar"
                  style={styles.detailIcon}
                />
                <View style={styles.detailTextContainer}>
                  <Text variant="bodySmall" style={styles.detailLabel}>
                    Date
                  </Text>
                  <Text variant="titleMedium" style={styles.detailValue}>
                    {new Date(appointment.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <Avatar.Icon
                  size={40}
                  icon="clock-outline"
                  style={styles.detailIcon}
                />
                <View style={styles.detailTextContainer}>
                  <Text variant="bodySmall" style={styles.detailLabel}>
                    Time
                  </Text>
                  <Text variant="titleMedium" style={styles.detailValue}>
                    {appointment.startTime} - {appointment.endTime}
                  </Text>
                </View>
              </View>

              <View style={styles.detailRow}>
                <Avatar.Icon
                  size={40}
                  icon="account-circle"
                  style={styles.detailIcon}
                />
                <View style={styles.detailTextContainer}>
                  <Text variant="bodySmall" style={styles.detailLabel}>
                    Created By
                  </Text>
                  <Text variant="titleMedium" style={styles.detailValue}>
                    {appointment.createdByName}
                  </Text>
                </View>
              </View>
            </View>

            {appointment.notes && (
              <>
                <Divider style={styles.divider} />
                <View style={styles.notesSection}>
                  <Text variant="titleMedium" style={styles.notesTitle}>
                    Notes
                  </Text>
                  <Text variant="bodyMedium" style={styles.notesText}>
                    {appointment.notes}
                  </Text>
                </View>
              </>
            )}

            <Divider style={styles.divider} />

            <View style={styles.metaSection}>
              <Text variant="bodySmall" style={styles.metaText}>
                Created: {new Date(appointment.createdAt).toLocaleString()}
              </Text>
              <Text variant="bodySmall" style={styles.metaText}>
                Last Updated: {new Date(appointment.updatedAt).toLocaleString()}
              </Text>
            </View>
          </Card.Content>
        </Card>

        <View style={styles.actionButtons}>
          {appointment.status === 'scheduled' && (
            <>
              <Button
                mode="contained"
                onPress={() =>
                  navigation.navigate('CreateAppointment', {
                    editMode: true,
                    appointmentId: appointment.id,
                  })
                }
                icon="pencil"
                style={styles.editButton}
              >
                Edit
              </Button>
              <Button
                mode="outlined"
                onPress={handleCancel}
                icon="close-circle"
                style={styles.cancelButton}
                textColor="#F44336"
              >
                Cancel Appointment
              </Button>
            </>
          )}
          <Button
            mode="outlined"
            onPress={handleDelete}
            icon="delete"
            style={styles.deleteButton}
            textColor="#D32F2F"
          >
            Delete
          </Button>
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
  scrollView: {
    flex: 1,
  },
  card: {
    margin: 16,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  classTypeChip: {
    height: Platform.OS === 'android' ? 36 : 32,
    paddingHorizontal: Platform.OS === 'android' ? 8 : 0,
  },
  statusChip: {
    height: Platform.OS === 'android' ? 36 : 32,
    paddingHorizontal: Platform.OS === 'android' ? 8 : 0,
  },
  chipText: {
    color: '#fff',
    fontSize: Platform.OS === 'android' ? 13 : 12,
    lineHeight: Platform.OS === 'android' ? 18 : undefined,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  divider: {
    marginVertical: 16,
  },
  detailSection: {
    gap: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    marginRight: 16,
    backgroundColor: '#f0f0f0',
  },
  detailTextContainer: {
    flex: 1,
  },
  detailLabel: {
    color: '#666',
    marginBottom: 4,
  },
  detailValue: {
    fontWeight: '500',
  },
  notesSection: {
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  notesTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  notesText: {
    color: '#333',
  },
  metaSection: {
    gap: 4,
  },
  metaText: {
    color: '#999',
    fontSize: 11,
  },
  actionButtons: {
    padding: 16,
    gap: 12,
  },
  editButton: {
    backgroundColor: '#2196F3',
  },
  cancelButton: {
    borderColor: '#F44336',
  },
  deleteButton: {
    borderColor: '#D32F2F',
  },
});
