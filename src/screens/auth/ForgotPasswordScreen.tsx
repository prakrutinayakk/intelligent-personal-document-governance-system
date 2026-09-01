import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList, ROUTES } from '../../constants/routes';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import AuthHeader from '../../components/common/AuthHeader';
import CustomTextInput from '../../components/common/CustomTextInput';
import CustomButton from '../../components/common/CustomButton';
import LoadingSpinner from '../../components/common/LoadingSpinner';

type ForgotPasswordScreenProps = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.FORGOT_PASSWORD
>;

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  navigation,
}) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);

  const emailError =
    touched && !email.trim()
      ? 'Email address is required.'
      : touched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? 'Please enter a valid email address.'
        : undefined;

 const handleSendResetLink = async () => {
  setTouched(true);

  if (emailError || loading) {
    return;
  }

  Keyboard.dismiss();
  setLoading(true);

  try {
    Alert.alert(
      'OTP Sent',
      'A verification code has been requested for this email.',
      [
        {
          text: 'Continue',
          onPress: () =>
            navigation.navigate(ROUTES.OTP_VERIFICATION, {
              email: email.trim(),
            }),
        },
      ],
    );
  } finally {
    setLoading(false);
  }
};
  
  const handleBackToLogin = () => {
    navigation.navigate(ROUTES.LOGIN);
  };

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
            <AuthHeader
              title="Forgot Password?"
              subtitle="Enter your registered email address to reset your password."
              logoSize={72}
            />

            <View style={styles.formContainer}>
              <CustomTextInput
                label="Email Address"
                placeholder="enter.your.email@example.com"
                value={email}
                onChangeText={value => {
                  setEmail(value);
                  setTouched(true);
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                leftIcon="email-outline"
                error={emailError}
              />

              <CustomButton
                title="Send Reset Link"
                onPress={handleSendResetLink}
                loading={loading}
                disabled={loading || !!emailError || !email.trim()}
                style={styles.submitButton}
              />

              <CustomButton
                title="Back to Sign In"
                onPress={handleBackToLogin}
                outlined
                disabled={loading}
              />

              <Text style={styles.infoText}>
                If an account exists with this email address, you will receive
                instructions to reset your password.
              </Text>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>

      {loading ? (
        <LoadingSpinner fullScreen text="Sending reset request..." />
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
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

  infoText: {
    marginTop: SPACING.md,
    textAlign: 'center',
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textMuted,
    lineHeight:
      TYPOGRAPHY.fontSize.xs * TYPOGRAPHY.lineHeight.normal,
  },
});

export default ForgotPasswordScreen;