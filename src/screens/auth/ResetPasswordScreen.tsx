import React, { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, ROUTES } from '../../constants/routes';
import { COLORS, SPACING } from '../../constants/theme';
import AuthHeader from '../../components/common/AuthHeader';
import CustomButton from '../../components/common/CustomButton';
import CustomTextInput from '../../components/common/CustomTextInput';
import LoadingSpinner from '../../components/common/LoadingSpinner';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.RESET_PASSWORD
>;

const ResetPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = () => {
    if (password.length < 8) {
      Alert.alert('Invalid password', 'Password must be at least 8 characters.');
      return;
    }

    if (password !== confirm) {
      Alert.alert('Passwords do not match', 'Enter the same password twice.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Password Reset', 'Your password has been reset successfully.', [
        {
          text: 'Sign In',
          onPress: () => navigation.navigate(ROUTES.LOGIN),
        },
      ]);
    }, 500);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <AuthHeader
          title="Reset Password"
          subtitle="Create a new secure password for your account."
          logoSize={72}
        />

        <CustomTextInput
          label="New Password"
          placeholder="Enter new password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          leftIcon="lock-outline"
        />

        <CustomTextInput
          label="Confirm Password"
          placeholder="Re-enter new password"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
          autoCapitalize="none"
          leftIcon="lock-outline"
        />

        <CustomButton
          title="Reset Password"
          onPress={submit}
          loading={loading}
          disabled={!password || !confirm || loading}
          style={styles.button}
        />
      </View>

      {loading ? (
        <LoadingSpinner fullScreen text="Resetting password..." />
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
  button: {
    marginTop: SPACING.lg,
  },
});

export default ResetPasswordScreen;