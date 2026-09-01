/**
 * Document Vault - Login Screen Component (TypeScript)
 *
 * File Location: src/screens/auth/LoginScreen.tsx
 * Purpose: Authentication login interface providing email and password input fields,
 * password visibility toggle, password reset navigation, registration navigation,
 * and keyboard-aware responsive scrolling adhering to Material Design standards.
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  Alert,
  StyleSheet,
  TextStyle,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, ROUTES } from '../../constants/routes';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import AuthHeader from '../../components/common/AuthHeader';
import CustomTextInput from '../../components/common/CustomTextInput';
import CustomButton from '../../components/common/CustomButton';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { validateLogin } from '../../utils/authValidation';
import { login as loginRequest } from '../../services/api/authApi';
import { getApiErrorMessage } from '../../services/api/apiClient';
import { useAuth } from '../../context/AuthContext';

type LoginScreenProps = NativeStackScreenProps<RootStackParamList, typeof ROUTES.LOGIN>;
type LoginField = 'email' | 'password';

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const { login: createSession } = useAuth();

  // Form Input States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [touchedFields, setTouchedFields] = useState<Partial<Record<LoginField, boolean>>>({});
  const isMountedRef = useRef(true);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Validate form values while the user types
  const validationErrors = validateLogin({ email, password });
  const hasValidationErrors = Object.keys(validationErrors).length > 0;

  const fieldSetters: Record<LoginField, (value: string) => void> = {
    email: setEmail,
    password: setPassword,
  };

  const handleFieldChange = (field: LoginField, value: string) => {
    setTouchedFields(currentFields => ({ ...currentFields, [field]: true }));
    fieldSetters[field](value);
  };
const handleNavigateToForgotPassword = () => {
  navigation.navigate(ROUTES.FORGOT_PASSWORD);
};

  const showValidationErrors = () => {
    setTouchedFields({ email: true, password: true });
  };

  // Login Submission Handler
  const handleLogin = async () => {
    if (hasValidationErrors || loading) {
      showValidationErrors();
      return;
    }

    Keyboard.dismiss();
    setLoading(true);

    try {
      const response = await loginRequest({
        email: email.trim(),
        password,
      });

      if (!response.success) {
        Alert.alert('Sign In Failed', response.message || 'Unable to sign in. Please try again.');
        return;
      }

      if (!response.token || !response.user) {
        Alert.alert('Sign In Failed', 'The server returned an incomplete authentication session.');
        return;
      }

      await createSession({ token: response.token, user: response.user });
      if (!isMountedRef.current) {
        return;
      }

      Alert.alert(
  'Sign In Successful',
  'Your sign-in request was completed successfully.',
  [
    {
      text: 'Continue',
      onPress: () =>
        navigation.navigate(
          ROUTES.PERSONAL_LOCKER,
        ),
    },
  ],
);
    } catch (error) {
      Alert.alert('Sign In Failed', getApiErrorMessage(error, 'An unexpected error occurred.'));
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  };

  // Navigation Handlers
 

  const handleNavigateToRegister = () => {
    navigation.navigate(ROUTES.REGISTER);
  };

  // Button interactive condition
  const isSubmitDisabled = hasValidationErrors || loading;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Centered Brand & Header Section */}
            <AuthHeader
              title="Welcome Back"
              subtitle="Sign in to access your secure document governance vault"
              logoSize={72}
            />

            {/* Login Form Container */}
            <View style={styles.formContainer}>
              {/* Email Address Field */}
              <CustomTextInput
                label="Email Address"
                placeholder="enter.your.email@example.com"
                value={email}
                onChangeText={value => handleFieldChange('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                leftIcon="email-outline"
                error={touchedFields.email ? validationErrors.email : undefined}
              />

              {/* Password Field */}
              <CustomTextInput
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={value => handleFieldChange('password', value)}
                secureTextEntry={true}
                autoCapitalize="none"
                leftIcon="lock-outline"
                error={touchedFields.password ? validationErrors.password : undefined}
              />

              {/* Forgot Password Text Link */}
              <TouchableOpacity
                onPress={handleNavigateToForgotPassword}
                disabled={loading}
                style={styles.forgotPasswordContainer}
                activeOpacity={0.7}
              >
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>

              {/* Submit Sign-In Button */}
              <CustomButton
                title="Sign In"
                onPress={handleLogin}
                loading={loading}
                disabled={isSubmitDisabled}
                style={styles.submitButton}
              />

              {/* Visual Divider with 'OR' Text */}
              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Navigation to Registration Screen Button */}
              <CustomButton
                title="Create New Account"
                onPress={handleNavigateToRegister}
                outlined={true}
                disabled={loading}
              />
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      {/* Full-Screen Request Loading Indicator */}
      {loading ? <LoadingSpinner fullScreen text="Signing in..." /> : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background, // Pure White (#FFFFFF)
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.xl,
    justifyContent: 'center',
  },
  formContainer: {
    width: '100%',
    marginTop: SPACING.md,
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginBottom: SPACING.lg,
    marginTop: -SPACING.xs,
  },
  forgotPasswordText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: TYPOGRAPHY.fontWeight.semibold as TextStyle['fontWeight'],
    color: COLORS.primary,
  },
  submitButton: {
    marginTop: SPACING.xs,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: SPACING.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.border,
  },
  dividerText: {
    paddingHorizontal: SPACING.md,
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: TYPOGRAPHY.fontWeight.medium as TextStyle['fontWeight'],
    color: COLORS.textMuted,
  },
});

export default LoginScreen;
