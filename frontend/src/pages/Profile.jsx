import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Phone, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';
import { getProfile, updateProfile } from '../utils/api';
import { useAppContext } from '../context/AppContext';
import Button from '../components/Button';
import { Spinner } from '../components/Loader';

const Profile = () => {
  const { setUser, t, lang } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [saving,  setSaving]  = useState(false);
  const [success, setSuccess] = useState(false);
  const [error,   setError]   = useState('');
  const [form, setForm] = useState({ name: '', phone: '', address: '' });

  useEffect(() => {
    getProfile()
      .then((res) => { const u = res.data.user; setForm({ name: u.name || '', phone: u.phone || '', address: u.address || '' }); })
      .catch(() => setError(t('common.error')))
      .finally(() => setLoading(false));
  }, []);

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true); setSuccess(false); setError('');
    try {
      const res = await updateProfile(form);
      setUser((prev) => ({ ...prev, ...res.data.user }));
      localStorage.setItem('user', JSON.stringify({ ...JSON.parse(localStorage.getItem('user') || '{}'), ...res.data.user }));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch { setError(t('common.error')); }
    finally { setSaving(false); }
  };

  if (loading) return <div className="h-[70vh] flex items-center justify-center bg-background"><Spinner /></div>;

  return (
    <div className="bg-background min-h-screen pt-32 pb-24 font-sans">
      <div className="container mx-auto px-6 lg:px-12 max-w-xl">

        {/* Header */}
        <div className="mb-14 border-b border-primary/5 pb-8">
          <p className="text-[10px] tracking-[0.35em] uppercase text-secondary mb-2">
            {lang === 'ar' ? 'إعدادات الحساب' : 'ACCOUNT SETTINGS'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-primary uppercase">
            {t('profile.title')}
          </h1>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>

          {/* Status messages */}
          {success && (
            <div className="mb-6 flex items-center gap-2 text-xs text-green-700 font-semibold bg-green-50 p-3.5 rounded-xl border border-green-200">
              <CheckCircle2 size={14}/> <span>{t('profile.success')}</span>
            </div>
          )}
          {error && (
            <div className="mb-6 flex items-center gap-2 text-xs text-red-500 font-semibold bg-red-50 p-3.5 rounded-xl border border-red-200">
              <AlertCircle size={14}/> <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">

            <div className="space-y-1.5">
              <label className="text-[9px] uppercase tracking-widest text-secondary font-bold pl-1 flex items-center gap-1.5">
                <User size={10} strokeWidth={2}/> {t('profile.name')}
              </label>
              <input
                required value={form.name} onChange={set('name')}
                className="w-full bg-lightGray/40 border border-primary/10 rounded-lg px-4 py-3.5 text-xs text-primary focus:outline-none focus:border-primary/30 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] uppercase tracking-widest text-secondary font-bold pl-1 flex items-center gap-1.5">
                <Phone size={10} strokeWidth={2}/> {t('profile.phone')}
              </label>
              <input
                value={form.phone} onChange={set('phone')}
                className="w-full bg-lightGray/40 border border-primary/10 rounded-lg px-4 py-3.5 text-xs text-primary focus:outline-none focus:border-primary/30 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] uppercase tracking-widest text-secondary font-bold pl-1 flex items-center gap-1.5">
                <MapPin size={10} strokeWidth={2}/> {t('profile.address')}
              </label>
              <textarea
                value={form.address} onChange={set('address')} rows={3}
                className="w-full bg-lightGray/40 border border-primary/10 rounded-lg px-4 py-3.5 text-xs text-primary focus:outline-none focus:border-primary/30 resize-none transition-colors"
              />
            </div>

            <div className="pt-2">
              <Button type="submit" disabled={saving} className="w-full py-4 text-xs font-bold tracking-widest uppercase">
                {saving ? t('profile.saving') : t('profile.save')}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
