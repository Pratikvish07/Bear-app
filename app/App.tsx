import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider, MD3LightTheme } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { configureAmplify } from './src/config/amplify';
import { LandingScreen } from './src/screens/LandingScreen';
import { ProgramDetailScreen } from './src/screens/ProgramDetailScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { ConfirmScreen } from './src/screens/ConfirmScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { AdminDashboardScreen } from './src/screens/AdminDashboardScreen';
import { CreateAppointmentScreen } from './src/screens/CreateAppointmentScreen';
import { TeacherScheduleScreen } from './src/screens/TeacherScheduleScreen';
import { TeacherCalendarScreen } from './src/screens/TeacherCalendarScreen';
import { AppointmentDetailScreen } from './src/screens/AppointmentDetailScreen';
import { SchoolManagementScreen } from './src/screens/SchoolManagementScreen';
import type { RootStackParamList } from './src/types';
import { Platform } from 'react-native';

const Stack = createNativeStackNavigator<RootStackParamList>();

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2c5f7d', // Deep Navy Blue from BEAR website
    secondary: '#5a8ca8', // Medium Blue
    background: '#f8f6f3', // Very Light Beige
    surface: '#ffffff',
    accent: '#d4a574', // Warm Gold/Tan
  },
};

export default function App() {
  useEffect(() => {
    // Configure AWS Amplify on app start
    configureAmplify();
  }, []);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <NavigationContainer>
          <StatusBar style="auto" />
          <Stack.Navigator
            initialRouteName="Landing"
            screenOptions={{
              headerShown: false,
            }}
          >
            <Stack.Screen
              name="Landing"
              component={LandingScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="ProgramDetail"
              component={ProgramDetailScreen}
              options={{
                title: 'Program Details',
                headerStyle: {
                  backgroundColor: '#6200ee',
                },
              }}
            />
            <Stack.Screen
              name="Register"
              component={RegisterScreen}
              options={{ title: 'Create Account' }}
            />
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ title: 'Sign In' }}
            />
            <Stack.Screen
              name="Confirm"
              component={ConfirmScreen}
              options={{ title: 'Confirm Email' }}
            />
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{
                title: 'Home',
                headerLeft: () => null,
              }}
            />
            <Stack.Screen
              name="AdminDashboard"
              component={AdminDashboardScreen}
              options={{
                title: 'Admin Dashboard',
                headerLeft: () => null,
              }}
            />
            <Stack.Screen
              name="CreateAppointment"
              component={CreateAppointmentScreen}
              options={{ title: 'Schedule Class' }}
            />
            <Stack.Screen
              name="TeacherSchedule"
              component={TeacherScheduleScreen}
              options={{
                title: 'My Schedule',
                headerLeft: () => null,
              }}
            />
            <Stack.Screen
              name="TeacherCalendar"
              component={TeacherCalendarScreen}
              options={{
                title: 'My Calendar',
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="AppointmentDetail"
              component={AppointmentDetailScreen}
              options={{
                headerShown: true,
                title: 'Class Details',
                headerStyle: { backgroundColor: '#ffffff' },
                headerTintColor: '#1a1a1a',
                headerShadowVisible: true,
              }}
            />
            <Stack.Screen
              name="SchoolManagement"
              component={SchoolManagementScreen}
              options={{ title: 'Manage Schools' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
