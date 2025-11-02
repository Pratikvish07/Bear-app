import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Text, Card, HelperText, Surface, ProgressBar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthService } from '../services/auth';
import { validateForm, registerSchema, calculatePasswordStrength } from '../utils/validation';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Register'>;

export function RegisterScreen({ navigation }: Props) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const passwordStrength = calculatePasswordStrength(formData.password);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleRegister = async () => {
    // Validate form
    const validation = validateForm(registerSchema, formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const result = await AuthService.register({
        email: formData.email,
        password: formData.password,
        name: formData.name,
      });

      if (result.success) {
        Alert.alert(
          'Registration Successful',
          result.message || 'Please check your email for confirmation code.',
          [
            {
              text: 'OK',
              onPress: () => navigation.navigate('Confirm', { email: formData.email }),
            },
          ]
        );
      } else {
        Alert.alert('Registration Failed', result.message || 'Please try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const navigateToLogin = () => {
    navigation.navigate('Login');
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
              Create Account ✨
            </Text>
            <Text variant="bodyMedium" style={styles.subtitle}>
              Start your journey with BEAR today
            </Text>

            <View style={styles.form}>
              <TextInput
                label="Email"
                value={formData.email}
                onChangeText={(value) => handleInputChange('email', value)}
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
                label="Name"
                value={formData.name}
                onChangeText={(value) => handleInputChange('name', value)}
                mode="outlined"
                autoCapitalize="words"
                autoComplete="name"
                error={!!errors.name}
                style={styles.input}
                left={<TextInput.Icon icon="account" />}
                outlineStyle={styles.inputOutline}
              />
              <HelperText type="error" visible={!!errors.name}>
                {errors.name}
              </HelperText>

              <TextInput
                label="Password"
                value={formData.password}
                onChangeText={(value) => handleInputChange('password', value)}
                mode="outlined"
                secureTextEntry={!showPassword}
                autoComplete="new-password"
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

              {formData.password.length > 0 && (
                <Surface style={styles.passwordStrength} elevation={1}>
                  <Text style={styles.strengthLabel}>Password Strength</Text>
                  <ProgressBar
                    progress={passwordStrength.score / 5}
                    color={passwordStrength.color}
                    style={styles.strengthBar}
                  />
                  <Text style={[styles.strengthText, { color: passwordStrength.color }]}>
                    {passwordStrength.feedback}
                  </Text>
                </Surface>
              )}

              <Button
                mode="contained"
                onPress={handleRegister}
                loading={loading}
                disabled={loading}
                style={styles.button}
                contentStyle={styles.buttonContent}
                icon="account-plus"
              >
                Create Account
              </Button>

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or</Text>
                <View style={styles.dividerLine} />
              </View>

              <Button
                mode="outlined"
                onPress={navigateToLogin}
                style={styles.secondaryButton}
                contentStyle={styles.buttonContent}
                icon="login"
              >
                Sign In to Existing Account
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
  passwordStrength: {
    marginTop: 8,
    marginBottom: 16,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#F1F8E9',
  },
  strengthLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#558B2F',
    marginBottom: 8,
  },
  strengthBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 8,
  },
  strengthText: {
    fontSize: 12,
    textAlign: 'right',
    fontWeight: '600',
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
