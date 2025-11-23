import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { Text, Card, Button, Avatar, Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthService } from '../services/auth';
import type { RootStackParamList, User } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const currentUser = await AuthService.getCurrentUser();
      if (currentUser) {
        setUser(currentUser);

        // Auto-redirect based on role
        if (currentUser.role === 'admin') {
          navigation.navigate('AdminDashboard');
        } else if (currentUser.role === 'teacher') {
          navigation.navigate('TeacherSchedule');
        }
      } else {
        // If no user found, redirect to login
        navigation.navigate('Login');
      }
    } catch (error) {
      console.error('Failed to load user data:', error);
      navigation.navigate('Login');
    }
  };

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          setLoading(true);
          try {
            const result = await AuthService.logout();
            if (result.success) {
              navigation.navigate('Login');
            } else {
              Alert.alert('Error', result.message || 'Failed to logout');
            }
          } catch (error) {
            Alert.alert('Error', 'An unexpected error occurred');
          } finally {
            setLoading(false);
          }
        },
      },
    ]);
  };

  const getInitials = (email: string, username?: string) => {
    if (username) {
      return username.substring(0, 2).toUpperCase();
    }
    return email.substring(0, 2).toUpperCase();
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text variant="bodyLarge">Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={styles.welcomeCard}>
          <Card.Content style={styles.welcomeContent}>
            <Avatar.Text
              size={80}
              label={getInitials(user.email, user.username)}
              style={styles.avatar}
            />
            <Text variant="headlineMedium" style={styles.welcomeTitle}>
              Welcome to Bear App!
            </Text>
            <Text variant="bodyLarge" style={styles.welcomeSubtitle}>
              {user.username || user.email}
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.profileCard}>
          <Card.Content>
            <Text variant="titleLarge" style={styles.sectionTitle}>
              Profile Information
            </Text>
            <Divider style={styles.divider} />

            <View style={styles.profileItem}>
              <Text variant="labelLarge" style={styles.label}>
                Email
              </Text>
              <Text variant="bodyLarge">{user.email}</Text>
            </View>

            {user.username && (
              <View style={styles.profileItem}>
                <Text variant="labelLarge" style={styles.label}>
                  Username
                </Text>
                <Text variant="bodyLarge">{user.username}</Text>
              </View>
            )}

            <View style={styles.profileItem}>
              <Text variant="labelLarge" style={styles.label}>
                User ID
              </Text>
              <Text variant="bodyMedium" style={styles.userId}>
                {user.id}
              </Text>
            </View>

            <View style={styles.profileItem}>
              <Text variant="labelLarge" style={styles.label}>
                Member Since
              </Text>
              <Text variant="bodyLarge">
                {new Date(user.createdAt).toLocaleDateString()}
              </Text>
            </View>
          </Card.Content>
        </Card>

        <Card style={styles.actionsCard}>
          <Card.Content>
            <Text variant="titleLarge" style={styles.sectionTitle}>
              Quick Actions
            </Text>
            <Divider style={styles.divider} />

            <View style={styles.actionButtons}>
              <Button
                mode="outlined"
                onPress={() =>
                  Alert.alert('Feature', 'Profile editing coming soon!')
                }
                style={styles.actionButton}
                icon="account-edit"
              >
                Edit Profile
              </Button>

              <Button
                mode="outlined"
                onPress={() => Alert.alert('Feature', 'Settings coming soon!')}
                style={styles.actionButton}
                icon="cog"
              >
                Settings
              </Button>

              <Button
                mode="contained"
                onPress={handleLogout}
                loading={loading}
                disabled={loading}
                style={[styles.actionButton, styles.logoutButton]}
                icon="logout"
                buttonColor="#d32f2f"
              >
                Logout
              </Button>
            </View>
          </Card.Content>
        </Card>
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
  scrollContent: {
    padding: 16,
    gap: 16,
  },
  welcomeCard: {
    elevation: 4,
  },
  welcomeContent: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    marginBottom: 16,
    backgroundColor: '#6200ee',
  },
  welcomeTitle: {
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: 'bold',
  },
  welcomeSubtitle: {
    textAlign: 'center',
    opacity: 0.7,
  },
  profileCard: {
    elevation: 4,
  },
  actionsCard: {
    elevation: 4,
  },
  sectionTitle: {
    marginBottom: 8,
    fontWeight: 'bold',
  },
  divider: {
    marginBottom: 16,
  },
  profileItem: {
    marginBottom: 16,
  },
  label: {
    marginBottom: 4,
    color: '#666',
  },
  userId: {
    fontFamily: 'monospace',
    fontSize: 12,
    opacity: 0.7,
  },
  actionButtons: {
    gap: 12,
  },
  actionButton: {
    paddingVertical: 4,
  },
  logoutButton: {
    marginTop: 8,
  },
});
