import React, { useEffect, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, ROUTES } from '../../constants/routes';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import AuthHeader from '../../components/common/AuthHeader';
import CustomButton from '../../components/common/CustomButton';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import VaultInput from '../../components/ui/VaultInput';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.OTP_VERIFICATION
>;
const OtpScreen: React.FC<Props> = ({ navigation, route }) => {
  const [otp, setOtp] = useState('');
  const [seconds, setSeconds] = useState(30);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setInterval(() => {
      setSeconds(value => Math.max(0, value - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [seconds]);

  const verifyOtp = async () => {
    if (!/^\d{6}$/.test(otp)) {
      Alert.alert('Invalid OTP', 'Enter the 6-digit OTP.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    navigation.navigate(ROUTES.RESET_PASSWORD, {
  resetToken: 'demo-reset-token',
});
    }, 500);
  };

  const resendOtp = () => {
    if (seconds > 0) return;
    setSeconds(30);
    Alert.alert('OTP Sent', 'A new OTP has been requested.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <AuthHeader
          title="Verify OTP"
          subtitle="Enter the 6-digit code sent to your registered email."
          logoSize={72}
        />

        <VaultInput
          label="One-time password"
          placeholder="123456"
          value={otp}
          onChangeText={value =>
            setOtp(value.replace(/\D/g, '').slice(0, 6))
          }
          keyboardType="number-pad"
          icon="key"
        />

        <Text style={styles.timer}>
          {seconds > 0
            ? `Resend available in ${seconds}s`
            : 'You can resend the OTP now'}
        </Text>

        <CustomButton
          title="Verify OTP"
          onPress={verifyOtp}
          loading={loading}
          disabled={otp.length !== 6 || loading}
          style={styles.button}
        />

        <CustomButton
          title="Resend OTP"
          onPress={resendOtp}
          outlined
          disabled={seconds > 0 || loading}
        />

        <CustomButton
          title="Back to Sign In"
          onPress={() => navigation.navigate(ROUTES.LOGIN)}
          outlined
          disabled={loading}
        />
      </View>

      {loading ? (
        <LoadingSpinner fullScreen text="Verifying OTP..." />
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    padding: SPACING.lg,
    justifyContent: 'center',
  },
  timer: {
    textAlign: 'center',
    marginVertical: SPACING.md,
    color: COLORS.textMuted,
    fontSize: TYPOGRAPHY.fontSize.sm,
  },
  button: {
    marginTop: SPACING.sm,
  },
});

export default OtpScreen;