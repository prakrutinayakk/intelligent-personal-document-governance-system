/**
 * Document Vault - Application Entry
 */

import React from 'react';
import {
  NavigationContainer,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import {
  GestureHandlerRootView,
} from 'react-native-gesture-handler';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

import LoadingSpinner from './src/components/common/LoadingSpinner';

import {
  ROUTES,
  RootStackParamList,
} from './src/constants/routes';

import {
  AuthProvider,
  useAuth,
} from './src/context/AuthContext';

import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/auth/LoginScreen';
import SignupScreen from './src/screens/auth/SignupScreen';
import ForgotPasswordScreen from './src/screens/auth/ForgotPasswordScreen';

import OtpScreen from './src/screens/auth/OtpScreen';
import ResetPasswordScreen from './src/screens/auth/ResetPasswordScreen';
import ChangePasswordScreen from './src/screens/auth/ChangePasswordScreen';

import PersonalLockerScreen from './src/screens/personal/PersonalLockerScreen';

import {
  DocumentUploadScreen,
  DocumentDetailsScreen,
  DocumentPreviewScreen,
  DocumentMetadataEditScreen,
} from './src/screens/personal/DocumentScreens';

import {
  FamilyLockerScreen,
  FamilyMembersScreen,
  FamilyInviteScreen,
  ManageFamilyScreen,
  FamilyDocumentDetailsScreen,
} from './src/screens/family/FamilyScreens';

const Stack =
  createNativeStackNavigator<RootStackParamList>();

const App = (): React.ReactElement => {
  const isDarkMode =
    useColorScheme() === 'dark';

  return (
    <GestureHandlerRootView
      style={styles.container}
    >
      <SafeAreaProvider>
        <AuthProvider>
          <StatusBar
            barStyle={
              isDarkMode
                ? 'light-content'
                : 'dark-content'
            }
          />

          <AppContent />
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

const AppContent = (): React.ReactElement => {
  const { loading } = useAuth();

  if (loading) {
    return (
      <LoadingSpinner
        fullScreen
        text="Restoring your secure session..."
      />
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={ROUTES.SPLASH}
        screenOptions={{
          headerShown: false,
        }}
      >
        {/* Authentication */}
        <Stack.Screen
          name={ROUTES.SPLASH}
          component={SplashScreen}
        />

        <Stack.Screen
          name={ROUTES.LOGIN}
          component={LoginScreen}
        />

        <Stack.Screen
          name={ROUTES.REGISTER}
          component={SignupScreen}
        />
<Stack.Screen
  name={ROUTES.OTP_VERIFICATION}
  component={OtpScreen}
/>
<Stack.Screen
  name={ROUTES.FORGOT_PASSWORD}
  component={ForgotPasswordScreen}
/>

<Stack.Screen
  name={ROUTES.RESET_PASSWORD}
  component={ResetPasswordScreen}
/>

<Stack.Screen
  name={ROUTES.CHANGE_PASSWORD}
  component={ChangePasswordScreen}
/>

        {/* Personal Locker */}
        <Stack.Screen
          name={ROUTES.PERSONAL_LOCKER}
          component={PersonalLockerScreen}
        />

        <Stack.Screen
          name={ROUTES.DOCUMENT_UPLOAD}
          component={DocumentUploadScreen}
        />

        <Stack.Screen
          name={ROUTES.DOCUMENT_DETAIL}
          component={DocumentDetailsScreen}
        />

        <Stack.Screen
          name={ROUTES.DOCUMENT_PREVIEW}
          component={DocumentPreviewScreen}
        />

        <Stack.Screen
          name={ROUTES.DOCUMENT_METADATA_EDIT}
          component={DocumentMetadataEditScreen}
        />

        {/* Family Locker */}
        <Stack.Screen
          name={ROUTES.FAMILY_LOCKER}
          component={FamilyLockerScreen}
        />

        <Stack.Screen
          name={ROUTES.FAMILY_MEMBERS}
          component={FamilyMembersScreen}
        />

        <Stack.Screen
          name={ROUTES.FAMILY_INVITE}
          component={FamilyInviteScreen}
        />

        <Stack.Screen
          name={ROUTES.MANAGE_FAMILY}
          component={ManageFamilyScreen}
        />

        <Stack.Screen
          name={ROUTES.FAMILY_DOCUMENT_DETAIL}
          component={
            FamilyDocumentDetailsScreen
          }
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;