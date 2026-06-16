// Firebase Authentication Service
import {
  User,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
  TwitterAuthProvider,
  GithubAuthProvider,
  OAuthProvider,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  linkWithPhoneNumber,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail,
  signInAnonymously,
} from 'firebase/auth';
import { auth } from './firebase';

export type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'unauthenticated' | 'error';
export type SocialProvider = 'google' | 'facebook' | 'twitter' | 'github' | 'microsoft' | 'yahoo';

export interface AuthState {
  user: User | null;
  status: AuthStatus;
  error: string | null;
}

export interface PhoneAuthResult {
  success: boolean;
  confirmationResult?: any;
  error?: string;
  verificationId?: string;
}

// Social Providers
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();
const twitterProvider = new TwitterAuthProvider();
const githubProvider = new GithubAuthProvider();
const microsoftProvider = new OAuthProvider('microsoft.com');
const yahooProvider = new OAuthProvider('yahoo.com');

// Sign up with email and password
export async function signUpWithEmail(email: string, password: string, displayName?: string) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    
    if (displayName) {
      await updateProfile(userCredential.user, { displayName });
    }
    
    return { success: true, user: userCredential.user };
  } catch (error: any) {
    console.error('Sign up error:', error);
    return { 
      success: false, 
      error: getErrorMessage(error) 
    };
  }
}

// Sign in with email and password
export async function signInWithEmail(email: string, password: string) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error: any) {
    console.error('Sign in error:', error);
    return { 
      success: false, 
      error: getErrorMessage(error) 
    };
  }
}

// Sign in with Google
export async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return { success: true, user: result.user };
  } catch (error: any) {
    console.error('Google sign in error:', error);
    return { 
      success: false, 
      error: getErrorMessage(error) 
    };
  }
}

// Sign in with Facebook
export async function signInWithFacebook() {
  try {
    const result = await signInWithPopup(auth, facebookProvider);
    return { success: true, user: result.user };
  } catch (error: any) {
    console.error('Facebook sign in error:', error);
    return { 
      success: false, 
      error: getErrorMessage(error) 
    };
  }
}

// Sign in with Twitter
export async function signInWithTwitter() {
  try {
    const result = await signInWithPopup(auth, twitterProvider);
    return { success: true, user: result.user };
  } catch (error: any) {
    console.error('Twitter sign in error:', error);
    return { 
      success: false, 
      error: getErrorMessage(error) 
    };
  }
}

// Sign in with GitHub
export async function signInWithGitHub() {
  try {
    const result = await signInWithPopup(auth, githubProvider);
    return { success: true, user: result.user };
  } catch (error: any) {
    console.error('GitHub sign in error:', error);
    return { 
      success: false, 
      error: getErrorMessage(error) 
    };
  }
}

// Sign in with Microsoft
export async function signInWithMicrosoft() {
  try {
    const result = await signInWithPopup(auth, microsoftProvider);
    return { success: true, user: result.user };
  } catch (error: any) {
    console.error('Microsoft sign in error:', error);
    return { 
      success: false, 
      error: getErrorMessage(error) 
    };
  }
}

// Sign in with Yahoo
export async function signInWithYahoo() {
  try {
    const result = await signInWithPopup(auth, yahooProvider);
    return { success: true, user: result.user };
  } catch (error: any) {
    console.error('Yahoo sign in error:', error);
    return { 
      success: false, 
      error: getErrorMessage(error) 
    };
  }
}

// Generic social sign-in function
export async function signInWithSocialProvider(provider: SocialProvider) {
  switch (provider) {
    case 'google':
      return signInWithGoogle();
    case 'facebook':
      return signInWithFacebook();
    case 'twitter':
      return signInWithTwitter();
    case 'github':
      return signInWithGitHub();
    case 'microsoft':
      return signInWithMicrosoft();
    case 'yahoo':
      return signInWithYahoo();
    default:
      return { success: false, error: 'Unknown provider' };
  }
}

// Sign out
export async function signOutUser() {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error: any) {
    console.error('Sign out error:', error);
    return { 
      success: false, 
      error: getErrorMessage(error) 
    };
  }
}

// Reset password
export async function resetPassword(email: string) {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true };
  } catch (error: any) {
    console.error('Password reset error:', error);
    return { 
      success: false, 
      error: getErrorMessage(error) 
    };
  }
}

// Listen to auth state changes
export function onAuthStateChange(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}

// Get current user
export function getCurrentUser(): User | null {
  return auth.currentUser;
}

// Helper function to get error messages
function getErrorMessage(error: any): string {
  const errorCode = error.code;
  
  switch (errorCode) {
    case 'auth/email-already-in-use':
      return 'This email is already registered. Please sign in instead.';
    case 'auth/invalid-email':
      return 'Invalid email address.';
    case 'auth/weak-password':
      return 'Password is too weak. Please use a stronger password.';
    case 'auth/user-not-found':
      return 'No account found with this email. Please sign up.';
    case 'auth/wrong-password':
      return 'Incorrect password. Please try again.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in popup was closed. Please try again.';
    case 'auth/account-exists-with-different-credential':
      return 'An account already exists with the same email but different sign-in credentials.';
    case 'auth/invalid-credential':
      return 'Invalid credentials. Please check your email and password.';
    case 'auth/invalid-phone-number':
      return 'Invalid phone number format. Please use format: +1234567890';
    case 'auth/missing-code':
      return 'Please enter the verification code.';
    case 'auth/code-expired':
      return 'Verification code has expired. Please request a new one.';
    case 'auth/invalid-verification-code':
      return 'Invalid verification code. Please try again.';
    case 'auth/quota-exceeded':
      return 'Too many requests. Please try again later.';
    default:
      return error.message || 'An authentication error occurred.';
  }
}

// Phone Authentication
export async function signInWithPhone(phoneNumber: string, recaptchaVerifier: RecaptchaVerifier): Promise<PhoneAuthResult> {
  try {
    const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier);
    return {
      success: true,
      confirmationResult,
      verificationId: confirmationResult.verificationId
    };
  } catch (error: any) {
    console.error('Phone sign in error:', error);
    return {
      success: false,
      error: getErrorMessage(error)
    };
  }
}

export async function confirmPhoneCode(confirmationResult: any, code: string): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    const result = await confirmationResult.confirm(code);
    return { success: true, user: result.user };
  } catch (error: any) {
    console.error('Phone code confirmation error:', error);
    return {
      success: false,
      error: getErrorMessage(error)
    };
  }
}

// Anonymous Authentication
export async function signInAnonymouslyAuth(): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    const result = await signInAnonymously(auth);
    return { success: true, user: result.user };
  } catch (error: any) {
    console.error('Anonymous sign in error:', error);
    return {
      success: false,
      error: getErrorMessage(error)
    };
  }
}

// Link phone number to existing account
export async function linkPhoneNumber(phoneNumber: string, recaptchaVerifier: RecaptchaVerifier): Promise<PhoneAuthResult> {
  try {
    const user = auth.currentUser;
    if (!user) {
      return { success: false, error: 'No user is currently signed in' };
    }
    
    const confirmationResult = await linkWithPhoneNumber(user, phoneNumber, recaptchaVerifier);
    return {
      success: true,
      confirmationResult,
      verificationId: confirmationResult.verificationId
    };
  } catch (error: any) {
    console.error('Link phone number error:', error);
    return {
      success: false,
      error: getErrorMessage(error)
    };
  }
}
