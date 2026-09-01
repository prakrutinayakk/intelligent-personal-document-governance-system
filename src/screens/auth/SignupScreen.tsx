/**
 * Document Vault - Signup Screen Component (TypeScript)
 *
 * File Location: src/screens/auth/SignupScreen.tsx
 * Purpose: Authentication registration interface providing full name, email, mobile number,
 * password, and confirm password input fields, password visibility toggles, login navigation,
 * and keyboard-aware responsive scrolling adhering to Material Design standards.
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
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
import { validateSignup } from '../../utils/authValidation';
import { register } from '../../services/api/authApi';
import { getApiErrorMessage } from '../../services/api/apiClient';

type SignupScreenProps = NativeStackScreenProps<RootStackParamList, typeof ROUTES.REGISTER>;
type SignupField = 'fullName' | 'email' | 'mobileNumber' | 'password' | 'confirmPassword';

export const SignupScreen: React.FC<SignupScreenProps> = ({ navigation }) => {
  // Form Input States
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [touchedFields, setTouchedFields] = useState<Partial<Record<SignupField, boolean>>>({});
  const isMountedRef = useRef(true);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Validate form values while the user types
  const validationErrors = validateSignup({
    fullName,
    email,
    mobileNumber,
    password,
    confirmPassword,
  });
  const hasValidationErrors = Object.keys(validationErrors).length > 0;

  const fieldSetters: Record<SignupField, (value: string) => void> = {
    fullName: setFullName,
    email: setEmail,
    mobileNumber: setMobileNumber,
    password: setPassword,
    confirmPassword: setConfirmPassword,
  };

  const handleFieldChange = (field: SignupField, value: string) => {
    setTouchedFields(currentFields => ({ ...currentFields, [field]: true }));
    fieldSetters[field](value);
  };

  const showValidationErrors = () => {
    setTouchedFields({
      fullName: true,
      email: true,
      mobileNumber: true,
      password: true,
      confirmPassword: true,
    });
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setMobileNumber('');
    setPassword('');
    setConfirmPassword('');
    setTouchedFields({});
  };

  // Registration Submission Handler
const handleRegister = async () => {
  if (hasValidationErrors || loading) {
    showValidationErrors();
    return;
  }

  Keyboard.dismiss();
  setLoading(true);

  try {
    const response = await register({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: mobileNumber.trim(),
      password,
    });

    console.log('🔥 RESPONSE FROM REGISTER:', response);

    if (!response.success) {
      Alert.alert(
        'Registration Failed',
        response.message || 'Unable to create your account.'
      );
      return;
    }

    console.log('🔥 REGISTRATION SUCCESS');

    Alert.alert(
      'Registration Successful',
      'Your account has been created successfully.',
      [
        {
          text: 'OK',
          onPress: () => resetForm(),
        },
      ]
    );
  } catch (error) {
    Alert.alert(
      'Registration Failed',
      getApiErrorMessage(
        error,
        'An unexpected error occurred.'
      )
    );
  } finally {
    setLoading(false);
  }
};
    
      

    

  // Navigation Handler
  const handleNavigateToLogin = () => {
    navigation.navigate(ROUTES.LOGIN);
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
              title="Create Account"
              subtitle="Register to securely manage your document governance vault"
              logoSize={72}
            />

            {/* Registration Form Container */}
            <View style={styles.formContainer}>
              {/* Full Name Field */}
              <CustomTextInput
                label="Full Name"
                placeholder="Enter your full name"
                value={fullName}
                onChangeText={value => handleFieldChange('fullName', value)}
                autoCapitalize="words"
                autoCorrect={false}
                leftIcon="account-outline"
                error={touchedFields.fullName ? validationErrors.fullName : undefined}
              />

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

              {/* Mobile Number Field */}
              <CustomTextInput
                label="Mobile Number"
                placeholder="Enter your mobile number"
                value={mobileNumber}
                onChangeText={value => handleFieldChange('mobileNumber', value)}
                keyboardType="phone-pad"
                leftIcon="phone-outline"
                error={touchedFields.mobileNumber ? validationErrors.mobileNumber : undefined}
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

              {/* Confirm Password Field */}
              <CustomTextInput
                label="Confirm Password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChangeText={value => handleFieldChange('confirmPassword', value)}
                secureTextEntry={true}
                autoCapitalize="none"
                leftIcon="lock-outline"
                error={touchedFields.confirmPassword ? validationErrors.confirmPassword : undefined}
              />

              {/* Submit Registration Button */}
              <CustomButton
                title="Register"
                onPress={handleRegister}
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

              {/* Navigation to Login Screen Button */}
              <CustomButton
                title="Already have an account? Sign In"
                onPress={handleNavigateToLogin}
                outlined={true}
                disabled={loading}
              />
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      {/* Full-Screen Request Loading Indicator */}
      {loading ? <LoadingSpinner fullScreen text="Creating your account..." /> : null}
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

export default SignupScreen;
