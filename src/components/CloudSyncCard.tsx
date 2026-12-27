import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  Cloud,
  CloudDownload,
  CloudUpload,
  LogIn,
  LogOut,
  Loader2,
} from 'lucide-react';
import type { NoorState } from '../lib/db';
import { formatFirebaseAuthError, isExpectedAuthError } from '../lib/authErrors';
import { auth, firebaseConfig } from '../lib/firebase';
import {
  getCloudSyncMeta,
  pullStateFromCloud,
  pushStateToCloud,
  signInWithGoogleForSync,
  signOutFromSync,
  type CloudSyncMeta,
} from '../lib/firebaseSync';
import type { Language } from '../types';

interface CloudSyncCardProps {
  state: NoorState;
  lang: Language;
  isOnline: boolean;
  onRestoreState: (restored: NoorState) => void;
  requireUnlock: (action: () => void) => void;
  onNotify: (msg: string) => void;
}

const SYNC_TEXTS: Record<
  Language,
  {
    title: string;
    desc: string;
    signIn: string;
    signOut: string;
    upload: string;
    restore: string;
    offlineHint: string;
    noBackupYet: string;
    lastSynced: string;
    savedOk: string;
    restoredOk: string;
    authErr: string;
    rulesErr: string;
    signedOutOk: string;
  }
> = {
  om: {
    title: 'Cloud Sync (Firebase)',
    desc: 'Galmee barattootaa, Hifzii fi adeemsa qo’annaa akkaawuntii Google keetti eeguu fi bilbila biraa irratti deebisuuf.',
    signIn: 'Google’n seeni',
    signOut: 'Ba’i',
    upload: 'Gara Cloud ol-kaasi',
    restore: 'Cloud irraa deebisi',
    offlineHint: 'Yeroo offline taatan dataan bilbila irratti ofiin kuufama. Sync gochuuf interneetii banaa.',
    noBackupYet: 'Backup’n Cloud irratti hin argamne.',
    lastSynced: 'Sync dhumaa',
    savedOk: 'Cloud irratti sirriitti ol-ka’ameera.',
    restoredOk: 'Cloud irraa sirriitti deebi’eera.',
    authErr: 'Seenuun hin milkoofne. Firebase Console keessatti Google Sign-In fi authDomain mirkaneessaa.',
    rulesErr: 'Hayyamni hin jiru. firestore.rules Firebase Console keessatti maxxansaa.',
    signedOutOk: 'Akkaawuntii irraa ba’ameera.',
  },
  ar: {
    title: 'المزامنة السحابية (Firebase)',
    desc: 'احفظ بيانات الطلاب والحفظ وتقدم الدراسة في حساب Google لاستعادتها على أي جهاز.',
    signIn: 'تسجيل الدخول بـ Google',
    signOut: 'خروج',
    upload: 'رفع إلى السحابة',
    restore: 'استعادة من السحابة',
    offlineHint: 'أثناء عدم الاتصال تُحفظ البيانات محلياً تلقائياً. اتصل بالإنترنت للمزامنة.',
    noBackupYet: 'لا توجد نسخة احتياطية على السحابة بعد.',
    lastSynced: 'آخر مزامنة',
    savedOk: 'تم الحفظ في السحابة بنجاح.',
    restoredOk: 'تمت الاستعادة من السحابة بنجاح.',
    authErr: 'تعذر تسجيل الدخول. تأكد من تفعيل Google Sign-In في Firebase Console.',
    rulesErr: 'لا توجد صلاحية كافية. يرجى نشر ملف firestore.rules في Firebase Console.',
    signedOutOk: 'تم تسجيل الخروج.',
  },
  en: {
    title: 'Cloud Sync (Firebase)',
    desc: 'Back up students, Hifz logs, and study progress to your Google account and restore across devices.',
    signIn: 'Sign in with Google',
    signOut: 'Sign out',
    upload: 'Upload to Cloud',
    restore: 'Restore from Cloud',
    offlineHint: 'While offline, everything saves locally. Connect to the internet to sync.',
    noBackupYet: 'No cloud backup found yet.',
    lastSynced: 'Last synced',
    savedOk: 'Saved to Firebase Cloud.',
    restoredOk: 'Restored from Firebase Cloud.',
    authErr: 'Sign-in failed. Enable Google Sign-In in your Firebase Console.',
    rulesErr: 'Permission denied. Publish firestore.rules in your Firebase Console.',
    signedOutOk: 'Signed out.',
  },
  am: {
    title: 'ክላውድ ማመሳሰል (Firebase)',
    desc: 'የተማሪዎች መረጃ፣ ሂፍዝ እና የጥናት እድገት በGoogle መለያዎ ያስቀምጡና በሌላ መሳሪያ ይመልሱ።',
    signIn: 'በGoogle ግባ',
    signOut: 'ውጣ',
    upload: 'ወደ ክላውድ ጫን',
    restore: 'ከክላውድ መልስ',
    offlineHint: 'ያለ ኢንተርኔት ሁሉም መረጃ በመሳሪያዎ ላይ ይቀመጣል። ለማመሳሰል ኢንተርኔት ያገናኙ።',
    noBackupYet: 'እስካሁን በክላውድ ላይ ምትኬ የለም።',
    lastSynced: 'የመጨረሻ ማመሳሰል',
    savedOk: 'በክላውድ ላይ በተሳካ ሁኔታ ተቀምጧል።',
    restoredOk: 'ከክላውድ በተሳካ ሁኔታ ተመልሷል።',
    authErr: 'መግባት አልተሳካም። በFirebase Console ውስጥ Google Sign-In ያብሩ።',
    rulesErr: 'ፈቃድ የለም። firestore.rules በFirebase Console ውስጥ ያትሙ።',
    signedOutOk: 'ወጥተዋል።',
  },
};

export const CloudSyncCard: React.FC<CloudSyncCardProps> = ({
  state,
  lang,
  isOnline,
  onRestoreState,
  requireUnlock,
  onNotify,
}) => {
  const st = SYNC_TEXTS[lang];
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [meta, setMeta] = useState<CloudSyncMeta | null>(null);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setErrorMsg(null);
      if (nextUser && isOnline) {
        void getCloudSyncMeta(nextUser.uid)
          .then(setMeta)
          .catch(() => {
            // quietly ignore initial meta read failure if rules aren't deployed yet
            setMeta(null);
          });
      } else {
        setMeta(null);
      }
    });
    return unsub;
  }, [isOnline]);

  const handleSignIn = async () => {
    setBusy(true);
    setErrorMsg(null);
    try {
      await signInWithGoogleForSync();
    } catch (err) {
      if (!isExpectedAuthError(err)) {
        console.error('CloudSync sign-in error:', err);
      }
      const parsed = formatFirebaseAuthError(err);
      setErrorMsg(
        parsed
          ? `${parsed.title} ${parsed.hint}${parsed.domainToCopy ? ` ${parsed.domainToCopy}` : ''} (${parsed.code})`
          : null
      );
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    setErrorMsg(null);
    try {
      await signOutFromSync();
      setMeta(null);
      onNotify(st.signedOutOk);
    } finally {
      setBusy(false);
    }
  };

  const handleUpload = async () => {
    if (!user) return;
    setBusy(true);
    setErrorMsg(null);
    try {
      const nextMeta = await pushStateToCloud(user.uid, state);
      setMeta(nextMeta);
      onNotify(st.savedOk);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      setErrorMsg(
        msg === 'FIRESTORE_OFFLINE'
          ? st.offlineHint
          : msg.includes('permission') || msg.includes('PERMISSION_DENIED')
          ? st.rulesErr
          : msg || st.rulesErr
      );
    } finally {
      setBusy(false);
    }
  };

  const handleRestore = () => {
    if (!user) return;
    requireUnlock(async () => {
      setBusy(true);
      setErrorMsg(null);
      try {
        const result = await pullStateFromCloud(user.uid, state.settings);
        if (!result) {
          setErrorMsg(st.noBackupYet);
          return;
        }
        onRestoreState(result.state);
        setMeta({
          updatedAtIso: result.updatedAtIso,
          studentCount: result.state.students.length,
          hifzCount: result.state.hifzLogs.length,
        });
        onNotify(st.restoredOk);
      } catch (err) {
        const msg = err instanceof Error ? err.message : '';
        setErrorMsg(
          msg === 'FIRESTORE_OFFLINE'
            ? st.offlineHint
            : msg.includes('permission') || msg.includes('PERMISSION_DENIED')
            ? st.rulesErr
            : msg || st.rulesErr
        );
      } finally {
        setBusy(false);
      }
    });
  };

  const formattedDate = meta?.updatedAtIso
    ? new Date(meta.updatedAtIso).toLocaleString()
    : null;

  return (
    <section className="space-y-3 border-b border-[#E3ECE7] pb-5 dark:border-[#1E352D]">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Cloud className="h-4 w-4 shrink-0 text-[#065F46] dark:text-[#34D399]" />
          <h3 className="text-sm font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
            {st.title}
          </h3>
        </div>
        <span className="rounded-full bg-[#EBF1EE] px-2 py-0.5 font-mono text-[10px] font-medium text-[#425A51] dark:bg-[#182C25] dark:text-[#A9C0B6]">
          {firebaseConfig.projectId}
        </span>
      </div>

      <p className="text-xs leading-relaxed text-[#5A7269] dark:text-[#8BA69B]">
        {isOnline ? st.desc : st.offlineHint}
      </p>

      {!user ? (
        <button
          type="button"
          disabled={busy || !isOnline}
          onClick={() => void handleSignIn()}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#065F46] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#044E3A] disabled:opacity-50 dark:bg-[#10B981] dark:text-[#04231A] cursor-pointer"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <LogIn className="h-4 w-4" />}
          <span>{st.signIn}</span>
        </button>
      ) : (
        <div className="space-y-3 rounded-2xl border border-[#D7E2DC] bg-[#F4F7F5] p-3.5 dark:border-[#223B32] dark:bg-[#0D1A15]">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                {user.displayName || user.email}
              </p>
              {user.email && user.displayName && (
                <p className="truncate text-[11px] text-[#5A7269] dark:text-[#8BA69B]">
                  {user.email}
                </p>
              )}
            </div>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleSignOut()}
              className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-xl px-2.5 text-xs font-medium text-[#425A51] hover:bg-[#E3ECE7] dark:text-[#A9C0B6] dark:hover:bg-[#182C25] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{st.signOut}</span>
            </button>
          </div>

          {formattedDate && (
            <p className="text-[11px] tabular-nums text-[#5A7269] dark:text-[#8BA69B]">
              {st.lastSynced}: {formattedDate} · {meta?.studentCount ?? 0} students · {meta?.hifzCount ?? 0} Hifz
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy || !isOnline}
              onClick={() => void handleUpload()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#065F46] px-3.5 text-xs font-semibold text-white hover:bg-[#044E3A] disabled:opacity-50 dark:bg-[#10B981] dark:text-[#04231A] cursor-pointer"
            >
              {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CloudUpload className="h-3.5 w-3.5" />}
              <span>{st.upload}</span>
            </button>
            <button
              type="button"
              disabled={busy || !isOnline}
              onClick={handleRestore}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D7E2DC] bg-white px-3.5 text-xs font-semibold text-[#0E1F19] hover:bg-[#F4F7F5] disabled:opacity-50 dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0] cursor-pointer"
            >
              <CloudDownload className="h-3.5 w-3.5" />
              <span>{st.restore}</span>
            </button>
          </div>
        </div>
      )}

      {errorMsg && (
        <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
          {errorMsg}
        </p>
      )}
    </section>
  );
};
