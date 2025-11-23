import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert, Platform } from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Card,
  SegmentedButtons,
  ActivityIndicator,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import DateTimePicker from '@react-native-community/datetimepicker';
import { AppointmentService } from '../services/appointment';
import { SchoolService } from '../services/school';
import { AuthService } from '../services/auth';
import type {
  RootStackParamList,
  School,
  User,
  ClassType,
  CreateAppointmentData,
} from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateAppointment'>;

export function CreateAppointmentScreen({ navigation, route }: Props) {
  const { editMode = false, appointmentId } = route.params || {};

  const [loading, setLoading] = useState(false);
  const [schools, setSchools] = useState<School[]>([]);
  const [teachers, setTeachers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Form state
  const [selectedSchool, setSelectedSchool] = useState<string>('');
  const [selectedTeacher, setSelectedTeacher] = useState<string>('');
  const [classType, setClassType] = useState<ClassType>('Music');
  const [date, setDate] = useState(new Date());
  const [startTime, setStartTime] = useState(new Date());
  const [endTime, setEndTime] = useState(new Date());
  const [notes, setNotes] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    setLoading(true);
    try {
      // Load current user
      const user = await AuthService.getCurrentUser();
      setCurrentUser(user);

      // Load schools
      const schoolsResult = await SchoolService.getAllSchools();
      if (schoolsResult.success && schoolsResult.data) {
        setSchools(schoolsResult.data);
      }

      // TODO: Load teachers from API
      // For now, using mock data
      setTeachers([
        {
          id: '1',
          email: 'teacher1@example.com',
          name: 'John Doe',
          role: 'teacher',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          email: 'teacher2@example.com',
          name: 'Jane Smith',
          role: 'teacher',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ]);

      // If edit mode, load appointment data
      if (editMode && appointmentId) {
        const result =
          await AppointmentService.getAppointmentById(appointmentId);
        if (result.success && result.data) {
          // Populate form with existing data
          setSelectedSchool(result.data.schoolId);
          setSelectedTeacher(result.data.teacherId);
          setClassType(result.data.classType);
          setNotes(result.data.notes || '');
          // Parse date and times
          // TODO: Parse and set date/time from result.data
        }
      }
    } catch (error) {
      console.error('Failed to load data:', error);
      Alert.alert('Error', 'Failed to load required data');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (date: Date): string => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleStartTimeChange = (event: any, selectedTime?: Date) => {
    setShowStartTimePicker(Platform.OS === 'ios');
    if (selectedTime) {
      setStartTime(selectedTime);
    }
  };

  const handleEndTimeChange = (event: any, selectedTime?: Date) => {
    setShowEndTimePicker(Platform.OS === 'ios');
    if (selectedTime) {
      setEndTime(selectedTime);
    }
  };

  const validateForm = (): boolean => {
    if (!selectedSchool) {
      Alert.alert('Validation Error', 'Please select a school');
      return false;
    }
    if (!selectedTeacher) {
      Alert.alert('Validation Error', 'Please select a teacher');
      return false;
    }
    if (startTime >= endTime) {
      Alert.alert('Validation Error', 'End time must be after start time');
      return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const appointmentData: CreateAppointmentData = {
        schoolId: selectedSchool,
        teacherId: selectedTeacher,
        classType,
        date: date.toISOString().split('T')[0],
        startTime: formatTime(startTime),
        endTime: formatTime(endTime),
        notes: notes.trim() || undefined,
      };

      const result =
        await AppointmentService.createAppointment(appointmentData);

      if (result.success) {
        Alert.alert('Success', 'Class appointment created successfully', [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]);
      } else {
        Alert.alert('Error', result.error || 'Failed to create appointment');
      }
    } catch (error) {
      console.error('Failed to create appointment:', error);
      Alert.alert('Error', 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  if (loading && schools.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" />
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text variant="headlineMedium" style={styles.headerTitle}>
          {editMode ? 'Edit Appointment' : 'New Class Appointment'}
        </Text>
      </View>

      <ScrollView style={styles.scrollView}>
        <Card style={styles.card}>
          <Card.Content>
            {/* Class Type Selection */}
            <Text variant="titleMedium" style={styles.sectionTitle}>
              Class Type
            </Text>
            <View style={styles.pickerContainer}>
              {[
                { value: 'Music', icon: '🎵' },
                { value: 'Visual Arts', icon: '🎨' },
                { value: 'Dance + Movement', icon: '💃' },
                { value: 'Media Arts', icon: '🎬' },
                { value: 'Wellness + SEL', icon: '🧘' },
                { value: 'Tutoring', icon: '📚' },
                { value: 'Animation', icon: '🎞️' },
                { value: 'Drama', icon: '🎭' },
                { value: 'STEM', icon: '🔬' },
                { value: 'Fashion Design', icon: '👗' },
                { value: 'Cooking', icon: '👨‍🍳' },
                { value: 'Sports', icon: '⚽' },
                { value: 'Shooting', icon: '🎯' },
                { value: 'Archery', icon: '🏹' },
              ].map((type) => (
                <Button
                  key={type.value}
                  mode={classType === type.value ? 'contained' : 'outlined'}
                  onPress={() => setClassType(type.value as ClassType)}
                  style={styles.selectionButton}
                  icon={() => <Text style={{ fontSize: 20 }}>{type.icon}</Text>}
                >
                  {type.value}
                </Button>
              ))}
            </View>

            {/* School Selection */}
            <Text
              variant="titleMedium"
              style={[styles.sectionTitle, styles.topMargin]}
            >
              Select School
            </Text>
            <View style={styles.pickerContainer}>
              {schools.map((school) => (
                <Button
                  key={school.id}
                  mode={selectedSchool === school.id ? 'contained' : 'outlined'}
                  onPress={() => setSelectedSchool(school.id)}
                  style={styles.selectionButton}
                  icon="school"
                >
                  {school.name}
                </Button>
              ))}
            </View>

            {/* Teacher Selection */}
            <Text
              variant="titleMedium"
              style={[styles.sectionTitle, styles.topMargin]}
            >
              Select Teacher
            </Text>
            <View style={styles.pickerContainer}>
              {teachers.map((teacher) => (
                <Button
                  key={teacher.id}
                  mode={
                    selectedTeacher === teacher.id ? 'contained' : 'outlined'
                  }
                  onPress={() => setSelectedTeacher(teacher.id)}
                  style={styles.selectionButton}
                  icon="account"
                >
                  {teacher.name}
                </Button>
              ))}
            </View>

            {/* Date Selection */}
            <Text
              variant="titleMedium"
              style={[styles.sectionTitle, styles.topMargin]}
            >
              Date
            </Text>
            {Platform.OS === 'web' ? (
              <input
                type="date"
                value={date.toISOString().split('T')[0]}
                onChange={(e: any) => {
                  const newDate = new Date(e.target.value);
                  setDate(newDate);
                }}
                style={{
                  borderWidth: 1,
                  borderColor: '#ccc',
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  backgroundColor: '#fff',
                  width: '100%',
                }}
              />
            ) : (
              <>
                <Button
                  mode="outlined"
                  onPress={() => setShowDatePicker(true)}
                  icon="calendar"
                  style={styles.dateButton}
                >
                  {formatDate(date)}
                </Button>
                {showDatePicker && (
                  <DateTimePicker
                    value={date}
                    mode="date"
                    display="default"
                    onChange={handleDateChange}
                    minimumDate={new Date()}
                  />
                )}
              </>
            )}

            {/* Time Selection */}
            <Text
              variant="titleMedium"
              style={[styles.sectionTitle, styles.topMargin]}
            >
              Time
            </Text>
            <View style={styles.timeContainer}>
              <View style={styles.timeField}>
                <Text variant="bodySmall" style={styles.timeLabel}>
                  Start Time
                </Text>
                {Platform.OS === 'web' ? (
                  <input
                    type="time"
                    value={formatTime(startTime)}
                    onChange={(e: any) => {
                      const [hours, minutes] = e.target.value.split(':');
                      const newTime = new Date();
                      newTime.setHours(parseInt(hours), parseInt(minutes));
                      setStartTime(newTime);
                    }}
                    style={{
                      borderWidth: 1,
                      borderColor: '#ccc',
                      borderRadius: 8,
                      padding: 12,
                      fontSize: 16,
                      backgroundColor: '#fff',
                      width: '100%',
                    }}
                  />
                ) : (
                  <Button
                    mode="outlined"
                    onPress={() => setShowStartTimePicker(true)}
                    icon="clock-outline"
                    style={styles.timeButton}
                  >
                    {formatTime(startTime)}
                  </Button>
                )}
              </View>
              <View style={styles.timeField}>
                <Text variant="bodySmall" style={styles.timeLabel}>
                  End Time
                </Text>
                {Platform.OS === 'web' ? (
                  <input
                    type="time"
                    value={formatTime(endTime)}
                    onChange={(e: any) => {
                      const [hours, minutes] = e.target.value.split(':');
                      const newTime = new Date();
                      newTime.setHours(parseInt(hours), parseInt(minutes));
                      setEndTime(newTime);
                    }}
                    style={{
                      borderWidth: 1,
                      borderColor: '#ccc',
                      borderRadius: 8,
                      padding: 12,
                      fontSize: 16,
                      backgroundColor: '#fff',
                      width: '100%',
                    }}
                  />
                ) : (
                  <Button
                    mode="outlined"
                    onPress={() => setShowEndTimePicker(true)}
                    icon="clock-outline"
                    style={styles.timeButton}
                  >
                    {formatTime(endTime)}
                  </Button>
                )}
              </View>
            </View>
            {Platform.OS !== 'web' && showStartTimePicker && (
              <DateTimePicker
                value={startTime}
                mode="time"
                display="default"
                onChange={handleStartTimeChange}
              />
            )}
            {Platform.OS !== 'web' && showEndTimePicker && (
              <DateTimePicker
                value={endTime}
                mode="time"
                display="default"
                onChange={handleEndTimeChange}
              />
            )}

            {/* Notes */}
            <Text
              variant="titleMedium"
              style={[styles.sectionTitle, styles.topMargin]}
            >
              Notes (Optional)
            </Text>
            <TextInput
              mode="outlined"
              placeholder="Add any special instructions or notes..."
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
              style={styles.notesInput}
            />
          </Card.Content>
        </Card>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <Button
            mode="outlined"
            onPress={() => navigation.goBack()}
            style={styles.cancelButton}
          >
            Cancel
          </Button>
          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
            style={styles.submitButton}
          >
            {editMode ? 'Update' : 'Create'} Appointment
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
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
  },
  card: {
    margin: 16,
    backgroundColor: '#fff',
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  topMargin: {
    marginTop: 24,
  },
  segmentedButtons: {
    marginBottom: 8,
  },
  segmentButton: {
    minWidth: 80,
  },
  pickerContainer: {
    gap: 8,
  },
  selectionButton: {
    marginBottom: 8,
  },
  dateButton: {
    marginBottom: 8,
  },
  timeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  timeField: {
    flex: 1,
  },
  timeLabel: {
    marginBottom: 4,
    color: '#666',
  },
  timeButton: {
    marginBottom: 8,
  },
  notesInput: {
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
  },
  submitButton: {
    flex: 2,
  },
});
