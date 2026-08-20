/**
 * Document Vault - Type-Safe Navigation Routes (TypeScript)
 *
 * File Location: src/constants/routes.ts
 * Purpose: Provides a centralized, type-safe enum/constant registry of route names
 * and parameter types to eliminate magic strings in React Navigation.
 */

export const ROUTES = {
  // Splash & Onboarding
  SPLASH: 'SplashScreen',

  // Authentication Stack
  LOGIN: 'LoginScreen',
  REGISTER: 'RegisterScreen',
  FORGOT_PASSWORD: 'ForgotPasswordScreen',
  RESET_PASSWORD: 'ResetPasswordScreen',

  // Core App & Dashboard Stack
  DASHBOARD: 'DashboardScreen',
  PROFILE: 'ProfileScreen',
  EDIT_PROFILE: 'EditProfileScreen',
  CHANGE_PASSWORD: 'ChangePasswordScreen',

  // Document Management & Storage Stack
  DOCUMENT_LIST: 'DocumentListScreen',
  DOCUMENT_DETAIL: 'DocumentDetailScreen',
  DOCUMENT_UPLOAD: 'DocumentUploadScreen',
  EMERGENCY_LOCKER: 'EmergencyLockerScreen',

  // OCR & Processing Stack
  OCR_REVIEW: 'OcrReviewScreen',

  // Verification Audit Stack
  VERIFICATION_AUDIT: 'VerificationAuditScreen',

  // Search Stack
  SEARCH: 'SearchScreen',

  // Family Locker Stack
  FAMILY_LOCKER: 'FamilyLockerScreen',
  FAMILY_INVITE: 'FamilyInviteScreen',

  // Notifications Stack
  NOTIFICATIONS: 'NotificationsScreen',
} as const;

export type RouteKeys = keyof typeof ROUTES;
export type RouteValues = (typeof ROUTES)[RouteKeys];

/**
 * Root Native Stack Navigation Parameter List
 */
export type RootStackParamList = {
  [ROUTES.SPLASH]: undefined;
  [ROUTES.LOGIN]: undefined;
  [ROUTES.REGISTER]: undefined;
  [ROUTES.FORGOT_PASSWORD]: undefined;
  [ROUTES.RESET_PASSWORD]: { resetToken?: string };
  [ROUTES.DASHBOARD]: undefined;
  [ROUTES.PROFILE]: undefined;
  [ROUTES.EDIT_PROFILE]: undefined;
  [ROUTES.CHANGE_PASSWORD]: undefined;
  [ROUTES.DOCUMENT_LIST]: { category?: string; visibility?: string };
  [ROUTES.DOCUMENT_DETAIL]: { documentId: string };
  [ROUTES.DOCUMENT_UPLOAD]: undefined;
  [ROUTES.EMERGENCY_LOCKER]: { pinVerified?: boolean };
  [ROUTES.OCR_REVIEW]: { firebaseUrl: string; fileType: string; sha256Hash: string };
  [ROUTES.VERIFICATION_AUDIT]: { documentId: string };
  [ROUTES.SEARCH]: { initialQuery?: string };
  [ROUTES.FAMILY_LOCKER]: undefined;
  [ROUTES.FAMILY_INVITE]: undefined;
  [ROUTES.NOTIFICATIONS]: undefined;
};

export default ROUTES;