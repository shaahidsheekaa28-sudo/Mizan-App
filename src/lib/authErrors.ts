import { firebaseConfig } from './firebase';

const EXPECTED_AUTH_CODES = [
  'auth/popup-closed-by-user',
  'auth/cancelled-popup-request',
  'auth/popup-blocked',
  'auth/network-request-failed',
  'auth/unauthorized-domain',
  'auth/email-already-in-use',
  'auth/invalid-credential',
  'auth/wrong-password',
  'auth/user-not-found',
  'auth/weak-password',
  'auth/invalid-email',
  'auth/too-many-requests',
];

export function isExpectedAuthError(err: unknown): boolean {
  const code =
    err && typeof err === 'object' && 'code' in err && typeof err.code === 'string'
      ? err.code
      : '';
  const message = err instanceof Error ? err.message : String(err ?? '');
  const combined = `${code} ${message}`;
  return EXPECTED_AUTH_CODES.some((c) => combined.includes(c));
}

export function formatFirebaseAuthError(err: unknown): {
  code: string;
  title: string;
  hint: string;
  domainToCopy?: string;
  autoSwitchToSignIn?: boolean;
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
      title: 'This preview domain is not authorized for Google Sign-In yet.',
      hint: `Add this hostname in Firebase Console (${firebaseConfig.projectId}) → Authentication → Settings → Authorized domains, or sign in with Email & Password below:`,
      domainToCopy: host || undefined,
    };
  }

  if (combined.includes('auth/operation-not-allowed')) {
    return {
      code: 'auth/operation-not-allowed',
      title: 'This sign-in provider is disabled.',
      hint: `Open Firebase Console (${firebaseConfig.projectId}) → Authentication → Sign-in method, enable it, and click Save.`,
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
      hint: 'Allow popups for this site and tap "Sign in with Google" again, or use Email & Password.',
    };
  }

  if (combined.includes('auth/network-request-failed')) {
    return {
      code: 'auth/network-request-failed',
      title: 'Google Sign-In could not verify this domain.',
      hint: `A browser privacy shield, firewall, or preview iframe blocked the Google origin check. Try Email & Password above (already works) or add this domain in Firebase Console (${firebaseConfig.projectId}) → Authentication → Settings → Authorized domains:`,
      domainToCopy: host || undefined,
    };
  }

  if (
    combined.includes('auth/invalid-credential') ||
    combined.includes('auth/wrong-password') ||
    combined.includes('auth/user-not-found')
  ) {
    return {
      code: code || 'auth/invalid-credential',
      title: 'Incorrect email or password.',
      hint: 'Check your email and password, tap "Forgot password?" to reset, or switch to Create Account if you are new.',
    };
  }

  if (combined.includes('auth/email-already-in-use')) {
    return {
      code: 'auth/email-already-in-use',
      title: 'This email already has an account.',
      hint: 'We switched you to Sign In — enter your password above, or tap "Forgot password?" to reset it.',
      autoSwitchToSignIn: true,
    };
  }

  if (combined.includes('auth/too-many-requests')) {
    return {
      code: 'auth/too-many-requests',
      title: 'Too many sign-in attempts.',
      hint: 'Please wait a moment and try again, or use "Forgot password?".',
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
    title: 'Sign-in could not complete.',
    hint: `Check Authentication → Sign-in method and Authorized domains in Firebase Console (${firebaseConfig.projectId}).${
      code ? ` Error: ${code}` : message ? ` Details: ${message}` : ''
    }`,
  };
}
