import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';
import { loginUser, registerUser, googleLogin } from '../utils/api';
import { useAppContext } from '../context/AppContext';
import Button from '../components/Button';

const GOOGLE_CLIENT_ID = '880967415446-d96sfqm54f0oki1674s6m7rdpilr29h7.apps.googleusercontent.com';

const Login = () => {
  const { login, t, lang } = useAppContext();
  const navigate  = useNavigate();
  const location  = useLocation();
  const [searchParams] = useSearchParams(); // لقراءة الإيميل وحالة التفعيل من الـ URL
  
  const googleBtnRef = useRef(null);
  const from      = location.state?.from || '/';
  const [mode,    setMode]    = useState('login');
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [showPw,  setShowPw]  = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
  
  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  // 1️⃣ تعبئة الإيميل ورسالة النجاح تلقائياً لو جاي من رابط تفعيل البريد
  useEffect(() => {
    const verifiedParam = searchParams.get('verified');
    const emailParam = searchParams.get('email');
    const errorParam = searchParams.get('error');

    if (verifiedParam === 'true') {
      setSuccessMsg(lang === 'ar' ? 'تم تأكيد بريدك الإلكتروني بنجاح! يمكنك التسجيل الآن.' : 'Email verified successfully! You can now log in.');
    }
    if (emailParam) {
      setForm((p) => ({ ...p, email: decodeURIComponent(emailParam) }));
    }
    if (errorParam) {
      setError(lang === 'ar' ? 'رابط التفعيل غير صالح أو منتهي الصلاحية' : 'Verification link expired or invalid.');
    }
  }, [searchParams, lang]);

  // 2️⃣ تحميل Google Identity Services
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => initGoogle();
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const initGoogle = () => {
    if (!window.google) return;

    window.google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: handleGoogleResponse,
      auto_select: false,
    });

    // رسم زر جوجل الرسمي المتوافق 100% بدون تهنيج
    if (googleBtnRef.current) {
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        width: '100%',
        text: 'continue_with',
        shape: 'pill',
      });
    }
  };

  const handleGoogleResponse = async (response) => {
    setLoading(true);
    setError('');
    try {
      if (!response.credential) {
        throw new Error('Google credential missing');
      }
      
      // فك التشفير للبيانات
      const payload = JSON.parse(atob(response.credential.split('.')[1]));
      
      const res = await googleLogin({
        email: payload.email,
        name: payload.name,
        googleId: payload.sub,
      });

      login(res.data.token, res.data.user);
      navigate(from, { replace: true });
    } catch (err) {
      console.error('Google Auth Error:', err);
      setError(err.response?.data?.message || err.response?.data?.error || 'Google login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    // 🛑 Custom Front-End Validation
    if (mode === 'register' && !form.name.trim()) {
      return setError(lang === 'ar' ? 'يرجى إدخال الاسم بالكامل' : 'Full name is required');
    }

    if (!form.email.trim()) {
      return setError(lang === 'ar' ? 'يرجى إدخال البريد الإلكتروني' : 'Email is required');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      return setError(lang === 'ar' ? 'بريد إلكتروني غير صحيح' : 'Invalid email address');
    }

    if (!form.password) {
      return setError(lang === 'ar' ? 'يرجى إدخال كلمة المرور' : 'Password is required');
    }

    if (form.password.length < 6) {
      return setError(lang === 'ar' ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : 'Password must be at least 6 characters');
    }

    setLoading(true);

    try {
      if (mode === 'login') {
        const res = await loginUser({ email: form.email.trim(), password: form.password });
        login(res.data.token, res.data.user);
        navigate(from, { replace: true });
      } else {
        await registerUser({ name: form.name.trim(), email: form.email.trim(), password: form.password, role: form.role });
        setSuccessMsg(t('login.registerSuccess'));
        setMode('login');
      }
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex font-sans">
      {/* Left: Editorial Brand Panel */}
      <div className="hidden lg:flex w-1/2 bg-nude items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-softPink/30 via-nude to-champagne/40" />
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-softPink/40 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-12 w-64 h-64 bg-champagne/40 rounded-full blur-2xl" />
        <div className="relative z-10 text-center px-16 space-y-6">
          <p className="text-[10px] tracking-[0.4em] uppercase text-secondary/70 font-bold">Est. 2024</p>
          <h2 className="text-6xl font-serif font-light text-primary tracking-tight leading-none">AURA.</h2>
          <div className="w-12 h-[1px] bg-primary/30 mx-auto"/>
          <p className="text-secondary text-sm font-light leading-relaxed max-w-xs mx-auto">
            {lang === 'ar'
              ? 'معيار جديد في عالم الجمال الفاخر.'
              : 'The new standard in luxury beauty.'}
          </p>
          <div className="pt-4 flex flex-col gap-2 text-[10px] tracking-[0.2em] uppercase text-secondary/60 font-bold">
            <span>✦ Curated Formulas</span>
            <span>✦ Dermatologist Approved</span>
            <span>✦ Clean Luxury</span>
          </div>
        </div>
      </div>

      {/* Right: Auth Form Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-20 bg-background">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm"
        >
          {/* AURA mark on mobile */}
          <p className="lg:hidden text-center text-2xl font-serif font-light text-primary mb-10 tracking-widest">AURA.</p>

          {/* Login / Register mode toggle */}
          <div className="flex border border-primary/10 rounded-full p-1 mb-10 bg-lightGray/30">
            {['login', 'register'].map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(''); setSuccessMsg(''); }}
                className={`flex-1 py-2.5 text-[10px] font-bold rounded-full transition-all tracking-[0.15em] uppercase focus:outline-none ${
                  mode === m ? 'bg-primary text-background shadow-sm' : 'text-secondary hover:text-primary'
                }`}
              >
                {m === 'login' ? t('login.signIn') : t('login.createAccount')}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <h1 className="text-2xl font-serif font-light text-primary mb-2 tracking-tight">
                {mode === 'login' ? t('login.welcomeBack') : t('login.joinAura')}
              </h1>
              <p className="text-secondary text-xs mb-8 font-light leading-relaxed">
                {mode === 'login' ? t('login.signInSub') : t('login.joinSub')}
              </p>

              {/* Status messages */}
              {error && (
                <div className="mb-5 flex items-center gap-2 text-xs text-red-500 font-semibold bg-red-50 p-3 rounded-lg">
                  <AlertCircle size={14} />
                  <span>{error}</span>
                </div>
              )}
              {successMsg && (
                <div className="mb-5 flex items-center gap-2 text-xs text-green-700 font-semibold bg-green-50 p-3 rounded-lg">
                  <CheckCircle2 size={14} />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* 💡 أُضيفت noValidate لإيقاف تنبيهات المتصفح الافتراضية */}
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {mode === 'register' && (
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider text-secondary font-bold pl-1">{t('login.fullName')}</label>
                    <input
                      value={form.name} onChange={set('name')}
                      className="w-full bg-lightGray/40 border border-primary/10 rounded-lg px-4 py-3 text-xs text-primary focus:outline-none focus:border-primary/30"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider text-secondary font-bold pl-1">{t('login.email')}</label>
                  <input
                    type="email" value={form.email} onChange={set('email')}
                    className="w-full bg-lightGray/40 border border-primary/10 rounded-lg px-4 py-3 text-xs text-primary focus:outline-none focus:border-primary/30"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] uppercase tracking-wider text-secondary font-bold pl-1">{t('login.password')}</label>
                  <div className="relative">
                    <input
                      type={showPw ? 'text' : 'password'} value={form.password}
                      onChange={set('password')}
                      className="w-full bg-lightGray/40 border border-primary/10 rounded-lg px-4 py-3 pr-12 text-xs text-primary focus:outline-none focus:border-primary/30"
                    />
                    <button type="button" onClick={() => setShowPw(!showPw)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors focus:outline-none">
                      {showPw ? <EyeOff size={14} strokeWidth={1.5}/> : <Eye size={14} strokeWidth={1.5}/>}
                    </button>
                  </div>
                </div>

                {mode === 'register' && (
                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider text-secondary font-bold pl-1">Account Type</label>
                    <select value={form.role} onChange={set('role')}
                      className="w-full bg-lightGray/40 border border-primary/10 rounded-lg px-4 py-3 text-xs text-primary focus:outline-none focus:border-primary/30 appearance-none">
                      <option value="customer">{t('login.customer')}</option>
                      <option value="seller">{t('login.seller')}</option>
                    </select>
                  </div>
                )}

                <div className="pt-2">
                  <Button type="submit" className="w-full py-4 text-xs font-bold tracking-widest uppercase" disabled={loading}>
                    {loading ? t('common.loading') : mode === 'login' ? t('login.signIn') : t('login.createAccount')}
                  </Button>
                </div>
              </form>

              {/* Divider */}
              <div className="flex items-center gap-3 my-6">
                <div className="flex-1 h-px bg-primary/10"/>
                <span className="text-[10px] text-secondary uppercase tracking-widest font-bold">or</span>
                <div className="flex-1 h-px bg-primary/10"/>
              </div>

              {/* Google Sign-In Container */}
              <div className="w-full flex justify-center">
                <div ref={googleBtnRef} className="w-full flex justify-center min-h-[44px]"></div>
              </div>

              {mode === 'login' && (
                <p className="text-center text-xs text-secondary mt-6 font-light">
                  {t('login.noAccount')}{' '}
                  <button onClick={() => setMode('register')} className="text-primary font-bold underline underline-offset-2 focus:outline-none">
                    {t('login.signUp')}
                  </button>
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;