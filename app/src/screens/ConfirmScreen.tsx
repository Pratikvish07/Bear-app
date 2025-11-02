import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Text, Card, HelperText } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthService } from '../services/auth';
import { validateForm, confirmationSchema } from '../utils/validation';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Confirm'>;

export function ConfirmScreen({ navigation, route }: Props) {
  const { email } = route.params;
  const [code, setCode] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleInputChange = (value: string) => {
    setCode(value);
    // Clear error when user starts typing
    if (errors.code) {
      setErrors(prev => ({ ...prev, code: '' }));
    }
  };

  const handleConfirm = async () => {
    // Validate form
    const validation = validateForm(confirmationSchema, { email, code });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const result = await AuthService.confirmRegistration({
        email,
        code,
      });

      if (result.success) {
        Alert.alert(
          'Email Confirmed',
          result.message || 'Your email has been confirmed successfully.',
          [
            {
              text: 'OK',
              onPress: () => navigation.navigate('Login'),
            },
          ]
        );
      } else {
        Alert.alert('Confirmation Failed', result.message || 'Please check your code and try again.');
      }
    } catch (error) {
      Alert.alert('Error', 'An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const navigateBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="headlineMedium" style={styles.title}>
              Confirm Your Email
            </Text>
            <Text variant="bodyMedium" style={styles.subtitle}>
              We've sent a confirmation code to:
            </Text>
            <Text variant="bodyLarge" style={styles.email}>
              {email}
            </Text>

            <View style={styles.form}>
              <TextInput
                label="Confirmation Code"
                value={code}
                onChangeText={handleInputChange}
                mode="outlined"
                keyboardType="number-pad"
                maxLength={6}
                error={!!errors.code}
                style={styles.input}
                placeholder="Enter 6-digit code"
              />
              <HelperText type="error" visible={!!errors.code}>
                {errors.code}
              </HelperText>

              <Button
                mode="contained"
                onPress={handleConfirm}
                loading={loading}
                disabled={loading || code.length !== 6}
                style={styles.button}
              >
                Confirm Email
              </Button>

              <View style={styles.actions}>
                <Button mode="text" onPress={navigateBack} compact>
                  Back to Registration
                </Button>
              </View>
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    elevation: 4,
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: 'bold',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 8,
    opacity: 0.7,
  },
  email: {
    textAlign: 'center',
    marginBottom: 24,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  form: {
    gap: 8,
  },
  input: {
    marginBottom: 4,
    textAlign: 'center',
  },
  button: {
    marginTop: 16,
    paddingVertical: 8,
  },
  actions: {
    alignItems: 'center',
    marginTop: 16,
  },
});
