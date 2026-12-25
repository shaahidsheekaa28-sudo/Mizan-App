import { firebaseConfig } from './firebase';

export function formatFirebaseAuthError(err: unknown): {
  code: string;
  title: string;
  hint: string;
  domainToCopy?: string;
} | null {
  const code =
    err && typeof err === 'object' && 'code' in err && typeof err.code === 'string'
      ? err.code
      : '';
  const message = err instanceof Error ? err.message : String(err ?? '');
  const combined = `${code} ${message}`;

  if (
    combined.includes('auth/popup-closed-by-user') ||
    combined.includes('auth/cancelled-popup-request')
  ) {
    return null;
  }

  const host = typeof window !== 'undefined' ? window.location.hostname : '';

  if (combined.includes('auth/unauthorized-domain')) {
    return {
      code: 'auth/unauthorized-domain',
      title: 'This app domain is not authorized in Firebase yet.',
      hint: `Open Firebase Console (${firebaseConfig.projectId}) → Authentication → Settings → Authorized domains, and add:`,
      domainToCopy: host || undefined,
    };
  }

  if (combined.includes('auth/operation-not-allowed')) {
    return {
      code: 'auth/operation-not-allowed',
      title: 'Google Sign-In provider is disabled.',
      hint: `Open Firebase Console (${firebaseConfig.projectId}) → Authentication → Sign-in method → Google → Enable, choose a support email, and Save.`,
    };
  }

  if (combined.includes('auth/configuration-not-found')) {
    return {
      code: 'auth/configuration-not-found',
      title: 'Firebase Authentication is not initialized yet.',
      hint: `Open Firebase Console (${firebaseConfig.projectId}) → Build → Authentication → click "Get started", then enable Google Sign-In.`,
    };
  }

  if (combined.includes('auth/popup-blocked')) {
    return {
      code: 'auth/popup-blocked',
      title: 'Browser blocked the Google sign-in popup.',
      hint: 'Allow popups for this site and tap "Sign in with Google" again.',
    };
  }

  if (combined.includes('auth/network-request-failed')) {
    return {
      code: 'auth/network-request-failed',
      title: 'Could not reach Firebase Authentication.',
      hint: `Check that your internet connection works and no ad-blocker/firewall is blocking identitytoolkit.googleapis.com. Also make sure this domain is added in Firebase Console (${firebaseConfig.projectId}) → Authentication → Settings → Authorized domains:`,
      domainToCopy: host || undefined,
    };
  }

  if (combined.includes('auth/invalid-credential') || combined.includes('auth/wrong-password') || combined.includes('auth/user-not-found')) {
    return {
      code: code || 'auth/invalid-credential',
      title: 'Incorrect email or password.',
      hint: 'Check your email and password, or switch to Create Account if you are new.',
    };
  }

  if (combined.includes('auth/email-already-in-use')) {
    return {
      code: 'auth/email-already-in-use',
      title: 'This email is already registered.',
      hint: 'Switch to Sign In and enter your password (or use Forgot password).',
    };
  }

  if (combined.includes('auth/weak-password')) {
    return {
      code: 'auth/weak-password',
      title: 'Password is too short.',
      hint: 'Please choose a password with at least 6 characters.',
    };
  }

  if (combined.includes('auth/invalid-email')) {
    return {
      code: 'auth/invalid-email',
      title: 'Invalid email address.',
      hint: 'Please enter a valid email address (for example: name@example.com).',
    };
  }

  if (combined.includes('auth/invalid-api-key')) {
    return {
      code: 'auth/invalid-api-key',
      title: 'Invalid Firebase API key.',
      hint: `Check your Web App API key inside Firebase Console (${firebaseConfig.projectId}) → Project settings.`,
    };
  }

  return {
    code: code || 'auth/error',
    title: 'Google Sign-In could not complete.',
    hint: `Check Authentication → Sign-in method (Google enabled) and Authorized domains in Firebase Console (${firebaseConfig.projectId}).${
      code ? ` Error: ${code}` : message ? ` Details: ${message}` : ''
    }`,
  };
}
