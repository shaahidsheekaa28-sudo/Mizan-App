import React, { useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  Eye,
  EyeOff,
  Globe,
  GraduationCap,
  Loader2,
  Lock,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { formatFirebaseAuthError, isExpectedAuthError } from '../lib/authErrors';
import {
  registerWithEmail,
  resetPasswordByEmail,
  signInWithEmail,
  signInWithGoogleForSync,
} from '../lib/firebaseSync';
import { LANGUAGE_OPTIONS } from '../lib/i18n';
import type { Language } from '../types';

interface LoginScreenProps {
  lang: Language;
  isDark: boolean;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onSignedIn: (user: User) => void;
  onContinueOffline?: () => void;
}

const LOGIN_TEXTS: Record<
  Language,
  {
    appName: string;
    arabicName: string;
    badge: string;
    headline: string;
    welcome: string;
    tabSignIn: string;
    tabRegister: string;
    fullName: string;
    email: string;
    password: string;
    forgotPassword: string;
    resetSent: string;
    enterEmailFirst: string;
    signInBtn: string;
    registerBtn: string;
    orDivider: string;
    signInGoogle: string;
    signingIn: string;
    continueOffline: string;
    note: string;
    features: { title: string; desc: string }[];
  }
> = {
  om: {
    appName: 'Mizan App',
    arabicName: 'ميزان',
    badge: 'Markaz & Platformii Barnootaa',
    headline: 'Baga gara Mizan App nagaan dhuftan',
    welcome:
      'Hifzii Qur’aanaa, barnoota ammayyaa Kutaa 1–10, qormaata ESSLCE, Exercise Solver fi kitaabota PDF iddoo tokkotti bulchuuf seenaa.',
    tabSignIn: 'Seeni',
    tabRegister: 'Akkaawuntii uumi',
    fullName: 'Maqaa guutuu',
    email: 'Imeelii',
    password: 'Jecha darbii',
    forgotPassword: 'Jecha darbii dagattee?',
    resetSent: 'Ergaan haaromsa jecha darbii gara imeelii keetti ergameera.',
    enterEmailFirst: 'Dura imeelii kee galchi.',
    signInBtn: 'Seeni',
    registerBtn: 'Galmaa’i',
    orDivider: 'yookiin',
    signInGoogle: 'Sign in with Google',
    signingIn: 'Seenaa jira...',
    continueOffline: 'Offline itti fufi (booda seeni)',
    note: 'Profile keessan nageenyaan Firestore keessatti kuufama. Yeroo offline taatanis appiin ni hojjeta.',
    features: [
      { title: 'Hifzii fi Muraja’aa', desc: 'Juzii, Suuraa, Aayataa fi fuula galmeessi' },
      { title: 'Barnoota 1–10 & ESSLCE', desc: 'Exercise Solver, yaadannoo fi qormaata' },
      { title: 'Kaalaandarii 3 & Offline', desc: 'Hijirii, Itoophiyaa fi Girigooriyaanii' },
    ],
  },
  ar: {
    appName: 'Mizan App',
    arabicName: 'ميزان',
    badge: 'منصة المركز والتعليم المتكامل',
    headline: 'مرحباً بك في تطبيق ميزان',
    welcome:
      'سجّل الدخول لإدارة حفظ القرآن الكريم، التعليم الحديث (الصفوف 1–10)، اختبارات ESSLCE، حل التمارين ومكتبة PDF في مكان واحد.',
    tabSignIn: 'تسجيل الدخول',
    tabRegister: 'إنشاء حساب',
    fullName: 'الاسم الكامل',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    forgotPassword: 'نسيت كلمة المرور؟',
    resetSent: 'تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك.',
    enterEmailFirst: 'يرجى إدخال بريدك الإلكتروني أولاً.',
    signInBtn: 'دخول',
    registerBtn: 'إنشاء حساب',
    orDivider: 'أو',
    signInGoogle: 'Sign in with Google',
    signingIn: 'جارٍ تسجيل الدخول...',
    continueOffline: 'المتابعة دون إنترنت (تسجيل الدخول لاحقاً)',
    note: 'يُحفظ ملفك الشخصي بأمان في Firestore، ويعمل التطبيق أيضاً دون إنترنت.',
    features: [
      { title: 'الحفظ والمراجعة', desc: 'متابعة الأجزاء والسور والآيات والصفحات' },
      { title: 'التعليم الحديث و ESSLCE', desc: 'حل التمارين والملخصات والاختبارات' },
      { title: '3 تقاويم والعمل دون إنترنت', desc: 'هجري وإثيوبي وميلادي' },
    ],
  },
  en: {
    appName: 'Mizan App',
    arabicName: 'ميزان',
    badge: 'Markaz & Modern Study Platform',
    headline: 'Welcome to Mizan App',
    welcome:
      'Sign in to access your Quran Hifz tracker, Grades 1–10 academic dashboard, ESSLCE exam prep, Exercise Solver, and offline study library.',
    tabSignIn: 'Sign In',
    tabRegister: 'Create Account',
    fullName: 'Full name',
    email: 'Email address',
    password: 'Password',
    forgotPassword: 'Forgot password?',
    resetSent: 'Password reset link sent to your email.',
    enterEmailFirst: 'Enter your email address first.',
    signInBtn: 'Sign In',
    registerBtn: 'Create Account',
    orDivider: 'or',
    signInGoogle: 'Sign in with Google',
    signingIn: 'Signing in...',
    continueOffline: 'Continue offline for now',
    note: 'Your profile is saved securely in Firestore when you sign in, and your study tools stay ready offline.',
    features: [
      { title: 'Quran Hifz & Muraja’a', desc: 'Track Juz, Surah, Ayah, and page ranges' },
      { title: 'Grades 1–10 & ESSLCE', desc: 'Exercise Solver, notes, and mock exams' },
      { title: 'Tri-Calendar & Offline', desc: 'Hijri, Ethiopian & Gregorian calendars' },
    ],
  },
  am: {
    appName: 'Mizan App',
    arabicName: 'ميزان',
    badge: 'የመርከዝ እና የዘመናዊ ትምህርት መድረክ',
    headline: 'ወደ Mizan App እንኳን በደህና መጡ',
    welcome:
      'የቁርአን ሂፍዝ መከታተያ፣ ከ1–10ኛ ክፍል ትምህርት፣ የESSLCE ፈተና ዝግጅት፣ Exercise Solver እና የPDF ቤተ-መጽሐፍት ለመጠቀም ይግቡ።',
    tabSignIn: 'ግባ',
    tabRegister: 'መለያ ፍጠር',
    fullName: 'ሙሉ ስም',
    email: 'ኢሜይል',
    password: 'የይለፍ ቃል',
    forgotPassword: 'የይለፍ ቃል ረሱ?',
    resetSent: 'የይለፍ ቃል መቀየሪያ ወደ ኢሜይልዎ ተልኳል።',
    enterEmailFirst: 'በመጀመሪያ ኢሜይልዎን ያስገቡ።',
    signInBtn: 'ግባ',
    registerBtn: 'ተመዝገብ',
    orDivider: 'ወይም',
    signInGoogle: 'Sign in with Google',
    signingIn: 'በመግባት ላይ...',
    continueOffline: 'ያለ ኢንተርኔት ቀጥል (በኋላ ይግቡ)',
    note: 'ሲገቡ መገለጫዎ በFirestore ላይ በደህንነት ይቀመጣል፤ መሳሪያዎቹም ያለ ኢንተርኔት ይሰራሉ።',
    features: [
      { title: 'ሂፍዝ እና ሙራጃዓ', desc: 'ጁዝ፣ ሱራ፣ አያ እና ገጾችን ይከታተሉ' },
      { title: 'ትምህርት 1–10 እና ESSLCE', desc: 'Exercise Solver፣ ማስታወሻዎች እና ፈተናዎች' },
      { title: '3 የቀን መቁጠሪያዎች', desc: 'ሂጅሪ፣ ኢትዮጵያዊ እና ግሪጎሪያን' },
    ],
  },
};

export const LoginScreen: React.FC<LoginScreenProps> = ({
  lang,
  isDark,
  onChangeLang,
  onToggleTheme,
  onSignedIn,
  onContinueOffline,
}) => {
  const lt = LOGIN_TEXTS[lang];
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);
  const [authErr, setAuthErr] = useState<ReturnType<typeof formatFirebaseAuthError>>(null);
  const [copiedDomain, setCopiedDomain] = useState(false);
  const [logoFallback, setLogoFallback] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setAuthErr(null);
    setInfoMsg(null);
    try {
      const user =
        mode === 'signin'
          ? await signInWithEmail(email, password)
          : await registerWithEmail(fullName, email, password);
      onSignedIn(user);
    } catch (err) {
      if (!isExpectedAuthError(err)) {
        console.error('Email Auth error:', err);
      }
      const formatted = formatFirebaseAuthError(err);
      if (formatted?.autoSwitchToSignIn) {
        setMode('signin');
        setInfoMsg(`${formatted.title} ${formatted.hint}`);
        setAuthErr(null);
      } else {
        setAuthErr(formatted);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleForgotPassword = async () => {
    setAuthErr(null);
    setInfoMsg(null);
    if (!email.trim()) {
      setInfoMsg(lt.enterEmailFirst);
      return;
    }
    setBusy(true);
    try {
      await resetPasswordByEmail(email);
      setInfoMsg(lt.resetSent);
    } catch (err) {
      if (!isExpectedAuthError(err)) {
        console.error('Password reset error:', err);
      }
      setAuthErr(formatFirebaseAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setBusy(true);
    setAuthErr(null);
    setInfoMsg(null);
    setCopiedDomain(false);
    try {
      const user = await signInWithGoogleForSync();
      onSignedIn(user);
    } catch (err) {
      if (!isExpectedAuthError(err)) {
        console.error('Google Sign-In error:', err);
      }
      setAuthErr(formatFirebaseAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleCopyDomain = async (domain: string) => {
    try {
      await navigator.clipboard.writeText(domain);
      setCopiedDomain(true);
      window.setTimeout(() => setCopiedDomain(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#F4F7F5] text-[#0E1F19] dark:bg-[#0A1411] dark:text-[#EDF4F0]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 start-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-[#065F46]/10 blur-3xl dark:bg-[#10B981]/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 end-1/4 h-72 w-72 rounded-full bg-[#D97706]/10 blur-3xl dark:bg-[#E2B857]/10"
      />

      {/* Top Bar */}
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
            <img src="/icon.svg" alt="" aria-hidden="true" className="h-9 w-9 rounded-xl shadow-sm" />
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

      {/* Main Card */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 items-center justify-center px-4 py-6 sm:px-6">
        <div className="w-full overflow-hidden rounded-[2rem] border border-[#D7E2DC] bg-white shadow-xl shadow-[#065F46]/5 dark:border-[#223B32] dark:bg-[#11201B]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Brand & Welcome Column */}
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#065F46] to-[#043C2D] p-7 text-white sm:p-9 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#FDE68A]">
                  {lt.badge}
                </span>

                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/95 p-1.5 shadow-md">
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
                    <h1 className="font-display text-2xl font-bold tracking-tight">
                      {lt.appName}
                    </h1>
                    <p dir="rtl" className="font-serif text-lg font-bold text-[#FCD34D]">
                      {lt.arabicName}
                    </p>
                  </div>
                </div>

                <h2 className="mt-6 font-display text-xl font-semibold leading-snug">
                  {lt.headline}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-white/85">
                  {lt.welcome}
                </p>
              </div>

              <div className="mt-7 space-y-3 border-t border-white/15 pt-5">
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

            {/* Auth Form Column */}
            <div className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-7">
              <div className="mx-auto w-full max-w-sm">
                {/* Sign In / Register Switch */}
                <div className="grid grid-cols-2 rounded-2xl bg-[#EBF1EE] p-1 dark:bg-[#182C25]">
                  {(['signin', 'register'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setMode(m);
                        setAuthErr(null);
                        setInfoMsg(null);
                      }}
                      className={`min-h-[40px] rounded-xl text-xs font-semibold transition-colors cursor-pointer sm:text-sm ${
                        mode === m
                          ? 'bg-white text-[#065F46] shadow-xs dark:bg-[#11201B] dark:text-[#34D399]'
                          : 'text-[#5A7269] hover:text-[#0E1F19] dark:text-[#8BA69B]'
                      }`}
                    >
                      {m === 'signin' ? lt.tabSignIn : lt.tabRegister}
                    </button>
                  ))}
                </div>

                {/* Email / Password Form */}
                <form onSubmit={(e) => void handleEmailSubmit(e)} className="mt-5 space-y-3">
                  {mode === 'register' && (
                    <label className="block">
                      <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                        {lt.fullName}
                      </span>
                      <input
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="mt-1 min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] px-3.5 text-sm text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                      />
                    </label>
                  )}

                  <label className="block">
                    <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                      {lt.email}
                    </span>
                    <div className="relative mt-1">
                      <Mail className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#789087]" />
                      <input
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] ps-10 pe-3.5 text-sm text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                      />
                    </div>
                  </label>

                  <label className="block">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#425A51] dark:text-[#A9C0B6]">
                        {lt.password}
                      </span>
                      {mode === 'signin' && (
                        <button
                          type="button"
                          onClick={() => void handleForgotPassword()}
                          className="text-[11px] font-medium text-[#065F46] hover:underline dark:text-[#34D399] cursor-pointer"
                        >
                          {lt.forgotPassword}
                        </button>
                      )}
                    </div>
                    <div className="relative mt-1">
                      <Lock className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#789087]" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="min-h-[44px] w-full rounded-xl border border-[#D7E2DC] bg-[#F4F7F5] ps-10 pe-11 text-sm text-[#0E1F19] focus:border-[#065F46] focus:outline-none dark:border-[#223B32] dark:bg-[#182C25] dark:text-[#EDF4F0]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label="Toggle password visibility"
                        className="absolute end-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#5A7269] hover:bg-[#E3ECE7] dark:text-[#8BA69B] dark:hover:bg-[#223B32] cursor-pointer"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </label>

                  <button
                    type="submit"
                    disabled={busy}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#065F46] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#044E3A] disabled:opacity-60 dark:bg-[#10B981] dark:text-[#04231A] dark:hover:bg-[#34D399] cursor-pointer"
                  >
                    {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>{busy ? lt.signingIn : mode === 'signin' ? lt.signInBtn : lt.registerBtn}</span>
                  </button>
                </form>

                {/* Divider */}
                <div className="my-4 flex items-center gap-3 text-[11px] font-medium text-[#789087]">
                  <span className="h-px flex-1 bg-[#D7E2DC] dark:bg-[#223B32]" />
                  <span>{lt.orDivider}</span>
                  <span className="h-px flex-1 bg-[#D7E2DC] dark:bg-[#223B32]" />
                </div>

                {/* Google Sign-In Button */}
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleGoogleSignIn()}
                  className="flex min-h-[48px] w-full items-center justify-center gap-3 rounded-2xl border border-[#CBD8D1] bg-white px-5 text-sm font-semibold text-[#0E1F19] shadow-xs transition-all hover:border-[#065F46]/50 hover:bg-[#F4F7F5] active:scale-[0.99] disabled:opacity-60 dark:border-[#2B4A3E] dark:bg-[#182C25] dark:text-[#EDF4F0] dark:hover:bg-[#223B32] cursor-pointer"
                >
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
                  <span>{lt.signInGoogle}</span>
                </button>

                {infoMsg && (
                  <p className="mt-3 rounded-xl bg-[#ECFDF5] px-3.5 py-2.5 text-center text-xs text-[#044E3A] dark:bg-[#0F2F25] dark:text-[#6EE7B7]">
                    {infoMsg}
                  </p>
                )}

                {authErr && (
                  <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-start text-xs leading-relaxed text-rose-900 dark:border-rose-900/50 dark:bg-rose-950/50 dark:text-rose-100">
                    <p className="font-semibold">{authErr.title}</p>
                    <p className="mt-1 opacity-90">{authErr.hint}</p>
                    {authErr.domainToCopy && (
                      <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 font-mono text-[11px] text-[#0E1F19] dark:bg-[#11201B] dark:text-[#EDF4F0]">
                        <span className="truncate">{authErr.domainToCopy}</span>
                        <button
                          type="button"
                          onClick={() => void handleCopyDomain(authErr.domainToCopy!)}
                          className="shrink-0 font-sans text-[11px] font-semibold text-[#065F46] hover:underline dark:text-[#34D399] cursor-pointer"
                        >
                          {copiedDomain ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    )}
                    <p className="mt-1.5 font-mono text-[10px] opacity-70">{authErr.code}</p>
                  </div>
                )}

                <p className="mt-4 text-center text-[11px] leading-relaxed text-[#5A7269] dark:text-[#8BA69B]">
                  {lt.note}
                </p>

                {onContinueOffline && (
                  <div className="mt-3 text-center">
                    <button
                      type="button"
                      onClick={onContinueOffline}
                      className="text-xs font-medium text-[#5A7269] underline-offset-4 hover:text-[#065F46] hover:underline dark:text-[#8BA69B] dark:hover:text-[#34D399] cursor-pointer"
                    >
                      {lt.continueOffline}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-3 text-center text-[11px] text-[#5A7269] dark:text-[#8BA69B]">
        {lt.appName} · {lt.arabicName}
      </footer>
    </div>
  );
};
