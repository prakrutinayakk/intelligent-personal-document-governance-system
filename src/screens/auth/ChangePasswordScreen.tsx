import React, { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { RootStackParamList, ROUTES } from '../../constants/routes';
import { COLORS, SPACING } from '../../constants/theme';

import CustomTextInput from '../../components/common/CustomTextInput';
import CustomButton from '../../components/common/CustomButton';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ScreenHeader from '../../components/ui/ScreenHeader';

type Props = NativeStackScreenProps<
  RootStackParamList,
  typeof ROUTES.CHANGE_PASSWORD
>;

const ChangePasswordScreen: React.FC<Props> = ({ navigation }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert('Missing information', 'Please complete all password fields.');
      return;
    }

    if (newPassword.length < 8) {
      Alert.alert(
        'Invalid password',
        'New password must be at least 8 characters.',
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert(
        'Passwords do not match',
        'New password and confirmation must match.',
      );
      return;
    }

    setLoading(true);

    // Member 2 backend API will be connected here.
    setTimeout(() => {
      setLoading(false);

      Alert.alert(
        'Password Changed',
        'Your password has been changed successfully.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ],
      );
    }, 600);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScreenHeader
        title="Change Password"
        subtitle="Keep your account secure."
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <CustomTextInput
          label="Current Password"
          placeholder="Enter current password"
          value={currentPassword}
          onChangeText={setCurrentPassword}
          secureTextEntry
          autoCapitalize="none"
          leftIcon="lock-outline"
        />

        <CustomTextInput
          label="New Password"
          placeholder="Enter new password"
          value={newPassword}
          onChangeText={setNewPassword}
          secureTextEntry
          autoCapitalize="none"
          leftIcon="lock-outline"
        />

        <CustomTextInput
          label="Confirm New Password"
          placeholder="Re-enter new password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          autoCapitalize="none"
          leftIcon="lock-outline"
        />

        <CustomButton
          title="Change Password"
          onPress={handleChangePassword}
          loading={loading}
          disabled={
            loading ||
            !currentPassword ||
            !newPassword ||
            !confirmPassword
          }
          style={styles.button}
        />
      </ScrollView>

      {loading ? (
        <LoadingSpinner fullScreen text="Updating password..." />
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
    padding: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  button: {
    marginTop: SPACING.lg,
  },
});

export default ChangePasswordScreen;