import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Text, Card, HelperText, IconButton, Surface } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthService } from '../services/auth';
import { validateForm, loginSchema } from '../utils/validation';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleLogin = async () => {
    // Validate form
    const validation = validateForm(loginSchema, formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      console.log('Attempting login for:', formData.email);
      const result = await AuthService.login({
        email: formData.email,
        password: formData.password,
      });

      console.log('Login result:', result);

      if (result.success && result.user) {
        console.log('Login successful, navigating to Home');
        navigation.navigate('Home');
      } else {
        console.log('Login failed:', result.message);
        Alert.alert('Login Failed', result.message || 'Please check your credentials.');
      }
    } catch (error: any) {
      console.error('Login screen error:', error);
      Alert.alert(
        'Error', 
        `An unexpected error occurred:\n\n${error.message || error.toString()}\n\nCheck console for details.`
      );
    } finally {
      setLoading(false);
    }
  };

  const navigateToRegister = () => {
    navigation.navigate('Register');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Surface style={styles.iconContainer} elevation={2}>
            <Text style={styles.bearIcon}>🐻</Text>
          </Surface>
          <Text variant="displaySmall" style={styles.appName}>
            BEAR
          </Text>
          <Text variant="titleMedium" style={styles.tagline}>
            Building Excellence And Resilience
          </Text>
        </View>

        <Card style={styles.card} mode="elevated">
          <Card.Content>
            <Text variant="headlineMedium" style={styles.title}>
              Welcome Back! 👋
            </Text>
            <Text variant="bodyMedium" style={styles.subtitle}>
              Sign in to continue your journey
            </Text>

            <View style={styles.form}>
              <TextInput
                label="Email"
                value={formData.email}
                onChangeText={(value: string) => handleInputChange('email', value)}
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                error={!!errors.email}
                style={styles.input}
                left={<TextInput.Icon icon="email" />}
                outlineStyle={styles.inputOutline}
              />
              <HelperText type="error" visible={!!errors.email}>
                {errors.email}
              </HelperText>

              <TextInput
                label="Password"
                value={formData.password}
                onChangeText={(value: string) => handleInputChange('password', value)}
                mode="outlined"
                secureTextEntry={!showPassword}
                autoComplete="current-password"
                error={!!errors.password}
                style={styles.input}
                left={<TextInput.Icon icon="lock" />}
                right={
                  <TextInput.Icon
                    icon={showPassword ? 'eye-off' : 'eye'}
                    onPress={() => setShowPassword(!showPassword)}
                  />
                }
                outlineStyle={styles.inputOutline}
              />
              <HelperText type="error" visible={!!errors.password}>
                {errors.password}
              </HelperText>

              <Button
                mode="contained"
                onPress={handleLogin}
                loading={loading}
                disabled={loading}
                style={styles.button}
                contentStyle={styles.buttonContent}
                icon="login"
              >
                Sign In
              </Button>

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
              </View>

              <Button
                mode="outlined"
                onPress={navigateToRegister}
                style={styles.secondaryButton}
                contentStyle={styles.buttonContent}
                icon="account-plus"
              >
                Create New Account
              </Button>
            </View>
          </Card.Content>
        </Card>

        <Text style={styles.footer}>
          © 2025 BEAR App. All rights reserved.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E9',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  bearIcon: {
    fontSize: 48,
  },
  appName: {
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 4,
  },
  tagline: {
    color: '#558B2F',
    opacity: 0.8,
  },
  card: {
    elevation: 8,
    borderRadius: 16,
    backgroundColor: '#fff',
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: 'bold',
    color: '#1B5E20',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#558B2F',
  },
  form: {
    gap: 8,
  },
  input: {
    marginBottom: 4,
    backgroundColor: '#fff',
  },
  inputOutline: {
    borderRadius: 12,
  },
  button: {
    marginTop: 16,
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#C8E6C9',
  },
  dividerText: {
    marginHorizontal: 16,
    color: '#81C784',
    fontWeight: '500',
  },
  secondaryButton: {
    borderRadius: 12,
    borderColor: '#4CAF50',
    borderWidth: 2,
  },
  footer: {
    textAlign: 'center',
    marginTop: 24,
    color: '#81C784',
    fontSize: 12,
  },
});
