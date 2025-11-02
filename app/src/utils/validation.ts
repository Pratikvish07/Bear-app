import { z } from 'zod';

// Email validation schema
export const emailSchema = z
  .string()
  .email('Please enter a valid email address')
  .min(1, 'Email is required');

// Password validation schema
export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character');

// Registration form schema
export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  name: z.string().min(2, 'Name must be at least 2 characters'),
});

// Login form schema
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
});

// Confirmation code schema
export const confirmationSchema = z.object({
  email: emailSchema,
  code: z.string().min(6, 'Confirmation code must be 6 digits').max(6, 'Confirmation code must be 6 digits'),
});

// Password strength calculator
export const calculatePasswordStrength = (password: string): {
  score: number;
  feedback: string;
  color: string;
} => {
  let score = 0;
  let feedback = 'Very Weak';
  let color = '#ff4444';

  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  switch (score) {
    case 0:
    case 1:
      feedback = 'Very Weak';
      color = '#ff4444';
      break;
    case 2:
      feedback = 'Weak';
      color = '#ff8800';
      break;
    case 3:
      feedback = 'Fair';
      color = '#ffaa00';
      break;
    case 4:
      feedback = 'Good';
      color = '#88cc00';
      break;
    case 5:
      feedback = 'Strong';
      color = '#00cc44';
      break;
  }

  return { score, feedback, color };
};

// Form validation helper
export const validateForm = <T>(schema: z.ZodSchema<T>, data: any): {
  isValid: boolean;
  errors: Record<string, string>;
  data?: T;
} => {
  try {
    const validatedData = schema.parse(data);
    return {
      isValid: true,
      errors: {},
      data: validatedData,
    };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      error.errors.forEach((err) => {
        const path = err.path.join('.');
        errors[path] = err.message;
      });
      return {
        isValid: false,
        errors,
      };
    }
    return {
      isValid: false,
      errors: { general: 'Validation failed' },
    };
  }
};
