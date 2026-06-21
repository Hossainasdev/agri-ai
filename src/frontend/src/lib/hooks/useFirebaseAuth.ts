// React Hook for Firebase Authentication
import { useState, useEffect, useCallback } from 'react';
import { User } from 'firebase/auth';
import {
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle,
  signInWithFacebook,
  signInWithTwitter,
  signInWithGitHub,
  signInWithMicrosoft,
  signInWithYahoo,
  signInWithSocialProvider,
  signInWithPhone,
  confirmPhoneCode,
  signInAnonymouslyAuth as firebaseSignInAnonymously,
  signOutUser,
  resetPassword,
  onAuthStateChange,
  getCurrentUser,
  AuthStatus,
  SocialProvider,
  PhoneAuthResult,
} from '../firebaseAuth';

export interface UseFirebaseAuthReturn {
  user: User | null;
  status: AuthStatus;
  error: string | null;
  signUp: (email: string, password: string, displayName?: string) => Promise<{ success: boolean; error?: string }>;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signInWithGoogleAuth: () => Promise<{ success: boolean; error?: string }>;
  signInWithFacebookAuth: () => Promise<{ success: boolean; error?: string }>;
  signInWithTwitterAuth: () => Promise<{ success: boolean; error?: string }>;
  signInWithGitHubAuth: () => Promise<{ success: boolean; error?: string }>;
  signInWithMicrosoftAuth: () => Promise<{ success: boolean; error?: string }>;
  signInWithYahooAuth: () => Promise<{ success: boolean; error?: string }>;
  signInWithProvider: (provider: SocialProvider) => Promise<{ success: boolean; error?: string }>;
  signInWithPhoneAuth: (phoneNumber: string, recaptchaVerifier: any) => Promise<PhoneAuthResult>;
  confirmPhoneCodeAuth: (confirmationResult: any, code: string) => Promise<{ success: boolean; user?: User; error?: string }>;
  signInAnonymouslyAuth: () => Promise<{ success: boolean; user?: User; error?: string }>;
  logout: () => Promise<{ success: boolean; error?: string }>;
  forgotPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export function useFirebaseAuth(): UseFirebaseAuthReturn {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<AuthStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setStatus('loading');
    
    const unsubscribe = onAuthStateChange((currentUser) => {
      setUser(currentUser);
      setStatus(currentUser ? 'authenticated' : 'unauthenticated');
      setError(null);
    });

    // Check for existing user on mount
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setStatus('authenticated');
    } else {
      setStatus('unauthenticated');
    }

    return () => unsubscribe();
  }, []);

  const signUp = useCallback(async (email: string, password: string, displayName?: string) => {
    setStatus('loading');
    setError(null);
    
    const result = await signUpWithEmail(email, password, displayName);
    
    if (result.success) {
      setStatus('authenticated');
      setUser(result.user);
    } else {
      setStatus('error');
      setError(result.error || 'Sign up failed');
    }
    
    return result;
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setStatus('loading');
    setError(null);
    
    const result = await signInWithEmail(email, password);
    
    if (result.success) {
      setStatus('authenticated');
      setUser(result.user);
    } else {
      setStatus('error');
      setError(result.error || 'Sign in failed');
    }
    
    return result;
  }, []);

  const signInWithGoogleAuth = useCallback(async () => {
    setStatus('loading');
    setError(null);
    
    const result = await signInWithGoogle();
    
    if (result.success) {
      setStatus('authenticated');
      setUser(result.user);
    } else {
      setStatus('error');
      setError(result.error || 'Google sign in failed');
    }
    
    return result;
  }, []);

  const signInWithFacebookAuth = useCallback(async () => {
    setStatus('loading');
    setError(null);
    
    const result = await signInWithFacebook();
    
    if (result.success) {
      setStatus('authenticated');
      setUser(result.user);
    } else {
      setStatus('error');
      setError(result.error || 'Facebook sign in failed');
    }
    
    return result;
  }, []);

  const signInWithTwitterAuth = useCallback(async () => {
    setStatus('loading');
    setError(null);
    
    const result = await signInWithTwitter();
    
    if (result.success) {
      setStatus('authenticated');
      setUser(result.user);
    } else {
      setStatus('error');
      setError(result.error || 'Twitter sign in failed');
    }
    
    return result;
  }, []);

  const signInWithGitHubAuth = useCallback(async () => {
    setStatus('loading');
    setError(null);
    
    const result = await signInWithGitHub();
    
    if (result.success) {
      setStatus('authenticated');
      setUser(result.user);
    } else {
      setStatus('error');
      setError(result.error || 'GitHub sign in failed');
    }
    
    return result;
  }, []);

  const signInWithMicrosoftAuth = useCallback(async () => {
    setStatus('loading');
    setError(null);
    
    const result = await signInWithMicrosoft();
    
    if (result.success) {
      setStatus('authenticated');
      setUser(result.user);
    } else {
      setStatus('error');
      setError(result.error || 'Microsoft sign in failed');
    }
    
    return result;
  }, []);

  const signInWithYahooAuth = useCallback(async () => {
    setStatus('loading');
    setError(null);
    
    const result = await signInWithYahoo();
    
    if (result.success) {
      setStatus('authenticated');
      setUser(result.user);
    } else {
      setStatus('error');
      setError(result.error || 'Yahoo sign in failed');
    }
    
    return result;
  }, []);

  const signInWithProvider = useCallback(async (provider: SocialProvider) => {
    setStatus('loading');
    setError(null);
    
    const result = await signInWithSocialProvider(provider);
    
    if (result.success) {
      setStatus('authenticated');
      setUser(result.user);
    } else {
      setStatus('error');
      setError(result.error || `${provider} sign in failed`);
    }
    
    return result;
  }, []);

  const signInWithPhoneAuth = useCallback(async (phoneNumber: string, recaptchaVerifier: any) => {
    setStatus('loading');
    setError(null);
    
    const result = await signInWithPhone(phoneNumber, recaptchaVerifier);
    
    if (result.success) {
      setStatus('loading'); // Still loading until code is confirmed
    } else {
      setStatus('error');
      setError(result.error || 'Phone sign in failed');
    }
    
    return result;
  }, []);

  const confirmPhoneCodeAuth = useCallback(async (confirmationResult: any, code: string) => {
    setStatus('loading');
    setError(null);
    
    const result = await confirmPhoneCode(confirmationResult, code);
    
    if (result.success) {
      setStatus('authenticated');
      setUser(result.user);
    } else {
      setStatus('error');
      setError(result.error || 'Phone code confirmation failed');
    }
    
    return result;
  }, []);

  const signInAnonymouslyAuth = useCallback(async () => {
    setStatus('loading');
    setError(null);
    
    const result = await firebaseSignInAnonymously();
    
    if (result.success) {
      setStatus('authenticated');
      setUser(result.user);
    } else {
      setStatus('error');
      setError(result.error || 'Anonymous sign in failed');
    }
    
    return result;
  }, []);

  const logout = useCallback(async () => {
    setStatus('loading');
    setError(null);
    
    const result = await signOutUser();
    
    if (result.success) {
      setStatus('unauthenticated');
      setUser(null);
    } else {
      setStatus('error');
      setError(result.error || 'Logout failed');
    }
    
    return result;
  }, []);

  const forgotPassword = useCallback(async (email: string) => {
    setStatus('loading');
    setError(null);
    
    const result = await resetPassword(email);
    
    if (result.success) {
      setStatus('unauthenticated');
    } else {
      setStatus('error');
      setError(result.error || 'Password reset failed');
    }
    
    return result;
  }, []);

  return {
    user,
    status,
    error,
    signUp,
    signIn,
    signInWithGoogleAuth,
    signInWithFacebookAuth,
    signInWithTwitterAuth,
    signInWithGitHubAuth,
    signInWithMicrosoftAuth,
    signInWithYahooAuth,
    signInWithProvider,
    signInWithPhoneAuth,
    confirmPhoneCodeAuth,
    signInAnonymouslyAuth,
    logout,
    forgotPassword,
    isLoading: status === 'loading',
    isAuthenticated: status === 'authenticated',
  };
}
