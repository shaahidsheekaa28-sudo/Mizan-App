import React, { useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  Globe,
  GraduationCap,
  Loader2,
  Moon,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { signInWithGoogleForSync } from '../lib/firebaseSync';
import { LANGUAGE_OPTIONS } from '../lib/i18n';
import type { Language } from '../types';

interface LoginScreenProps {
  lang: Language;
  isDark: boolean;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onSignedIn: (user: User) => void;
}

const LOGIN_TEXTS: Record<
  Language,
  {
    appName: string;
    arabicName: string;
    badge: string;
    headline: string;
    welcome: string;
    signInGoogle: string;
    signingIn: string;
    note: string;
    features: { title: string; desc: string }[];
    errorGeneric: string;
    errorPopupBlocked: string;
    errorNetwork: string;
  }
> = {
  om: {
    appName: 'Mizan App',
    arabicName: 'ميزان',
    badge: 'Markaz & Platformii Barnootaa',
    headline: 'Baga gara Mizan App nagaan dhuftan',
    welcome:
      'Hifzii Qur’aanaa, barnoota ammayyaa Kutaa 1–10, qormaata ESSLCE, Exercise Solver fi kitaabota PDF iddoo tokkotti bulchuuf akkaawuntii Google keessaniin seenaa.',
    signInGoogle: 'Sign in with Google',
    signingIn: 'Seenaa jira...',
    note: 'Itti fufuudhaan odeeffannoon profile keessanii nageenyaan Firestore keessatti kuufama. Yeroo offline taatanis appiin ni hojjeta.',
    features: [
      { title: 'Hifzii fi Muraja’aa', desc: 'Juzii, Suuraa, Aayataa fi fuula galmeessi' },
      { title: 'Barnoota 1–10 & ESSLCE', desc: 'Exercise Solver, yaadannoo fi qormaata' },
      { title: 'Kaalaandarii 3 & Offline', desc: 'Hijirii, Itoophiyaa fi Girigooriyaanii' },
    ],
    errorGeneric:
      'Google’n seenuun hin milkoofne. Firebase Console keessatti Google Sign-In akka baname mirkaneessaa.',
    errorPopupBlocked: 'Popup’n browseriin cufameera. Hayyama popup banaa irra deebi’aa yaalaa.',
    errorNetwork: 'Interneetiin hin jiru. Seenuuf yeroo gabaabaaf interneetii banaa.',
  },
  ar: {
    appName: 'Mizan App',
    arabicName: 'ميزان',
    badge: 'منصة المركز والتعليم المتكامل',
    headline: 'مرحباً بك في تطبيق ميزان',
    welcome:
      'سجّل الدخول بحساب Google لإدارة حفظ القرآن الكريم، التعليم الحديث (الصفوف 1–10)، اختبارات ESSLCE، حل التمارين ومكتبة PDF في مكان واحد.',
    signInGoogle: 'Sign in with Google',
    signingIn: 'جارٍ تسجيل الدخول...',
    note: 'عند تسجيل الدخول يُحفظ ملفك الشخصي بأمان في Firestore، ويعمل التطبيق أيضاً دون إنترنت.',
    features: [
      { title: 'الحفظ والمراجعة', desc: 'متابعة الأجزاء والسور والآيات والصفحات' },
      { title: 'التعليم الحديث و ESSLCE', desc: 'حل التمارين والملخصات والاختبارات' },
      { title: '3 تقاويم والعمل دون إنترنت', desc: 'هجري وإثيوبي وميلادي' },
    ],
    errorGeneric: 'تعذر تسجيل الدخول بـ Google. تأكد من تفعيل Google Sign-In في Firebase Console.',
    errorPopupBlocked: 'تم حظر نافذة تسجيل الدخول. يرجى السماح بالنوافذ المنبثقة والمحاولة مجدداً.',
    errorNetwork: 'لا يوجد اتصال بالإنترنت. يرجى الاتصال لتسجيل الدخول.',
  },
  en: {
    appName: 'Mizan App',
    arabicName: 'ميزان',
    badge: 'Markaz & Modern Study Platform',
    headline: 'Welcome to Mizan App',
    welcome:
      'Sign in with Google to access your Quran Hifz tracker, Grades 1–10 academic dashboard, ESSLCE exam prep, Exercise Solver, and offline study library.',
    signInGoogle: 'Sign in with Google',
    signingIn: 'Signing in...',
    note: 'Your profile is saved securely in Firestore when you sign in, and your study tools stay ready offline.',
    features: [
      { title: 'Quran Hifz & Muraja’a', desc: 'Track Juz, Surah, Ayah, and page ranges' },
      { title: 'Grades 1–10 & ESSLCE', desc: 'Exercise Solver, notes, and mock exams' },
      { title: 'Tri-Calendar & Offline', desc: 'Hijri, Ethiopian & Gregorian calendars' },
    ],
    errorGeneric: 'Google sign-in failed. Please ensure Google Sign-In is enabled in Firebase Console.',
    errorPopupBlocked: 'The sign-in popup was blocked by your browser. Please allow popups and try again.',
    errorNetwork: 'No internet connection. Connect briefly to sign in with Google.',
  },
  am: {
    appName: 'Mizan App',
    arabicName: 'ميزان',
    badge: 'የመርከዝ እና የዘመናዊ ትምህርት መድረክ',
    headline: 'ወደ Mizan App እንኳን በደህና መጡ',
    welcome:
      'የቁርአን ሂፍዝ መከታተያ፣ ከ1–10ኛ ክፍል ትምህርት፣ የESSLCE ፈተና ዝግጅት፣ Exercise Solver እና የPDF ቤተ-መጽሐፍት ለመጠቀም በGoogle ይግቡ።',
    signInGoogle: 'Sign in with Google',
    signingIn: 'በመግባት ላይ...',
    note: 'ሲገቡ መገለጫዎ በFirestore ላይ በደህንነት ይቀመጣል፤ መሳሪያዎቹም ያለ ኢንተርኔት ይሰራሉ።',
    features: [
      { title: 'ሂፍዝ እና ሙራጃዓ', desc: 'ጁዝ፣ ሱራ፣ አያ እና ገጾችን ይከታተሉ' },
      { title: 'ትምህርት 1–10 እና ESSLCE', desc: 'Exercise Solver፣ ማስታወሻዎች እና ፈተናዎች' },
      { title: '3 የቀን መቁጠሪያዎች', desc: 'ሂጅሪ፣ ኢትዮጵያዊ እና ግሪጎሪያን' },
    ],
    errorGeneric: 'በGoogle መግባት አልተሳካም። በFirebase Console ውስጥ Google Sign-In መብራቱን ያረጋግጡ።',
    errorPopupBlocked: 'የመግቢያ መስኮቱ በብራውዘር ታግዷል። እባክዎ ፖፕ-አፕ ይፍቀዱና እንደገና ይሞክሩ።',
    errorNetwork: 'ኢንተርኔት የለም። ለመግባት ለጊዜው ኢንተርኔት ያገናኙ።',
  },
};

export const LoginScreen: React.FC<LoginScreenProps> = ({
  lang,
  isDark,
  onChangeLang,
  onToggleTheme,
  onSignedIn,
}) => {
  const lt = LOGIN_TEXTS[lang];
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [logoFallback, setLogoFallback] = useState(false);

  const handleGoogleSignIn = async () => {
    setBusy(true);
    setErrorMsg(null);
    try {
      const user = await signInWithGoogleForSync();
      onSignedIn(user);
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('popup-closed-by-user') || msg.includes('cancelled-popup-request')) {
        setErrorMsg(null);
      } else if (msg.includes('popup-blocked')) {
        setErrorMsg(lt.errorPopupBlocked);
      } else if (msg.includes('network-request-failed')) {
        setErrorMsg(lt.errorNetwork);
      } else {
        setErrorMsg(lt.errorGeneric);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F4F7F5] text-[#0E1F19] dark:bg-[#0A1411] dark:text-[#EDF4F0]">
      {/* Subtle ambient geometric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 start-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-[#065F46]/10 blur-3xl dark:bg-[#10B981]/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 end-1/4 h-72 w-72 rounded-full bg-[#D97706]/10 blur-3xl dark:bg-[#E2B857]/10"
      />

      {/* Compact Top Bar: Language Switcher & Theme */}
      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          {!logoFallback ? (
            <img
              src="/pwa-192x192.png"
              alt=""
              aria-hidden="true"
              onError={() => setLogoFallback(true)}
              className="h-9 w-9 rounded-xl object-cover shadow-sm"
            />
          ) : (
            <img
              src="/icon.svg"
              alt=""
              aria-hidden="true"
              className="h-9 w-9 rounded-xl shadow-sm"
            />
          )}
          <div className="flex items-baseline gap-2">
            <span className="font-display text-base font-semibold tracking-tight">
              {lt.appName}
            </span>
            <span dir="rtl" className="font-serif text-sm font-bold text-[#875F10] dark:text-[#E2B857]">
              {lt.arabicName}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="inline-flex items-center gap-1 rounded-xl border border-[#D7E2DC] bg-white/90 p-1 backdrop-blur-sm dark:border-[#223B32] dark:bg-[#11201B]/90">
            <Globe className="ms-1.5 h-3.5 w-3.5 text-[#065F46] dark:text-[#34D399]" />
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLang(opt.code)}
                className={`min-h-[30px] rounded-lg px-2 text-[11px] font-semibold transition-colors cursor-pointer ${
                  lang === opt.code
                    ? 'bg-[#D6EFE5] text-[#044E3A] dark:bg-[#143B2E] dark:text-[#34D399]'
                    : 'text-[#5A7269] hover:text-[#0E1F19] dark:text-[#8BA69B] dark:hover:text-[#EDF4F0]'
                }`}
              >
                {opt.short}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Light mode' : 'Dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D7E2DC] bg-white/90 text-[#425A51] transition-colors hover:bg-[#EBF1EE] dark:border-[#223B32] dark:bg-[#11201B]/90 dark:text-[#A9C0B6] cursor-pointer"
          >
            {isDark ? <Sun className="h-4.5 w-4.5 text-[#E2B857]" /> : <Moon className="h-4.5 w-4.5" />}
          </button>
        </div>
      </header>

      {/* Main Centered Welcome / Sign-In Card */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-4 py-8 sm:px-6">
        <div className="w-full overflow-hidden rounded-[2rem] border border-[#D7E2DC] bg-white shadow-xl shadow-[#065F46]/5 dark:border-[#223B32] dark:bg-[#11201B]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Brand & Welcome Column */}
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#065F46] to-[#043C2D] p-7 text-white sm:p-9 lg:col-span-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#FDE68A]">
                  {lt.badge}
                </span>

                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/95 p-1.5 shadow-md">
                    {!logoFallback ? (
                      <img
                        src="/pwa-192x192.png"
                        alt="Mizan App"
                        onError={() => setLogoFallback(true)}
                        className="h-full w-full rounded-xl object-cover"
                      />
                    ) : (
                      <img src="/icon.svg" alt="Mizan App" className="h-full w-full rounded-xl" />
                    )}
                  </div>
                  <div>
                    <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                      {lt.appName}
                    </h1>
                    <p dir="rtl" className="font-serif text-xl font-bold text-[#FCD34D]">
                      {lt.arabicName}
                    </p>
                  </div>
                </div>

                <h2 className="mt-6 font-display text-xl font-semibold leading-snug sm:text-2xl">
                  {lt.headline}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                  {lt.welcome}
                </p>
              </div>

              <div className="mt-8 space-y-3 border-t border-white/15 pt-5">
                {[
                  { icon: BookOpen, ...lt.features[0] },
                  { icon: GraduationCap, ...lt.features[1] },
                  { icon: CalendarDays, ...lt.features[2] },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/12 text-[#FCD34D]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-white">{title}</p>
                      <p className="text-[11px] text-white/75">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sign-In Action Column */}
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
              <div className="mx-auto w-full max-w-sm text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#065F46] dark:bg-[#0F2F25] dark:text-[#34D399]">
                  <ShieldCheck className="h-6 w-6" />
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold text-[#0E1F19] dark:text-[#EDF4F0]">
                  {lt.appName}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A7269] dark:text-[#8BA69B]">
                  {lt.note}
                </p>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleGoogleSignIn()}
                  className="mt-7 flex min-h-[52px] w-full items-center justify-center gap-3 rounded-2xl border border-[#CBD8D1] bg-white px-5 text-sm font-semibold text-[#0E1F19] shadow-sm transition-all hover:border-[#065F46]/50 hover:bg-[#F4F7F5] active:scale-[0.99] disabled:opacity-60 dark:border-[#2B4A3E] dark:bg-[#182C25] dark:text-[#EDF4F0] dark:hover:bg-[#223B32] cursor-pointer"
                >
                  {busy ? (
                    <Loader2 className="h-5 w-5 animate-spin text-[#065F46] dark:text-[#34D399]" />
                  ) : (
                    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                  )}
                  <span>{busy ? lt.signingIn : lt.signInGoogle}</span>
                </button>

                {errorMsg && (
                  <p className="mt-4 rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs leading-relaxed text-rose-800 dark:bg-rose-950/50 dark:text-rose-200">
                    {errorMsg}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-4 text-center text-[11px] text-[#5A7269] dark:text-[#8BA69B]">
        {lt.appName} · {lt.arabicName}
      </footer>
    </div>
  );
};
