/**
 * Document Vault - Navigation Routes
 */

export const ROUTES = {
  SPLASH: 'SplashScreen',

  // Authentication
  LOGIN: 'LoginScreen',
  REGISTER: 'RegisterScreen',
  FORGOT_PASSWORD: 'ForgotPasswordScreen',
  RESET_PASSWORD: 'ResetPasswordScreen',
  EMAIL_VERIFY: 'EmailVerifyScreen',
OTP_VERIFICATION: 'OtpScreen',
  // Core
  DASHBOARD: 'DashboardScreen',
  PROFILE: 'ProfileScreen',
  EDIT_PROFILE: 'EditProfileScreen',
  CHANGE_PASSWORD: 'ChangePasswordScreen',

  // Personal locker
  PERSONAL_LOCKER: 'PersonalLockerScreen',
  DOCUMENT_LIST: 'DocumentListScreen',
  DOCUMENT_DETAIL: 'DocumentDetailsScreen',
  DOCUMENT_UPLOAD: 'DocumentUploadScreen',
  DOCUMENT_PREVIEW: 'DocumentPreviewScreen',
  DOCUMENT_METADATA_EDIT: 'DocumentMetadataEditScreen',

  // Other existing modules
  EMERGENCY_LOCKER: 'EmergencyLockerScreen',
  OCR_REVIEW: 'OcrReviewScreen',
  VERIFICATION_AUDIT: 'VerificationAuditScreen',
  SEARCH: 'SearchScreen',
  NOTIFICATIONS: 'NotificationsScreen',

  // Family locker
  FAMILY_LOCKER: 'FamilyLockerScreen',
  FAMILY_MEMBERS: 'FamilyMembersScreen',
  FAMILY_INVITE: 'FamilyInviteScreen',
  MANAGE_FAMILY: 'ManageFamilyScreen',
  FAMILY_DOCUMENT_DETAIL: 'FamilyDocumentDetailsScreen',
} as const;

export type RouteKeys = keyof typeof ROUTES;
export type RouteValues =
  (typeof ROUTES)[RouteKeys];

export type RootStackParamList = {
  [ROUTES.SPLASH]: undefined;

  [ROUTES.LOGIN]: undefined;
  [ROUTES.REGISTER]: undefined;
  [ROUTES.FORGOT_PASSWORD]: undefined;
[ROUTES.OTP_VERIFICATION]: {
  email?: string;
};
  [ROUTES.RESET_PASSWORD]: {
    resetToken?: string;
  };
  [ROUTES.EMAIL_VERIFY]: undefined;

  [ROUTES.DASHBOARD]: undefined;
  [ROUTES.PROFILE]: undefined;
  [ROUTES.EDIT_PROFILE]: undefined;
  [ROUTES.CHANGE_PASSWORD]: undefined;

  [ROUTES.PERSONAL_LOCKER]: undefined;

  [ROUTES.DOCUMENT_LIST]: {
    category?: string;
    visibility?: string;
  };

  [ROUTES.DOCUMENT_DETAIL]: {
    documentId: string;
  };

  [ROUTES.DOCUMENT_UPLOAD]: undefined;

  [ROUTES.DOCUMENT_PREVIEW]: {
    documentId: string;
  };

  [ROUTES.DOCUMENT_METADATA_EDIT]: {
    documentId: string;
  };

  [ROUTES.EMERGENCY_LOCKER]: {
    pinVerified?: boolean;
  };

  [ROUTES.OCR_REVIEW]: {
    firebaseUrl: string;
    fileType: string;
    sha256Hash: string;
  };

  [ROUTES.VERIFICATION_AUDIT]: {
    documentId: string;
  };

  [ROUTES.SEARCH]: {
    initialQuery?: string;
  };

  [ROUTES.NOTIFICATIONS]: undefined;

  [ROUTES.FAMILY_LOCKER]: undefined;

  [ROUTES.FAMILY_MEMBERS]: undefined;

  [ROUTES.FAMILY_INVITE]: undefined;

  [ROUTES.MANAGE_FAMILY]: {
    memberId: string;
  };

  [ROUTES.FAMILY_DOCUMENT_DETAIL]: {
    documentId: string;
  };
};

export default ROUTES;