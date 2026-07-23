import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ArrowRight, ArrowUp } from 'lucide-react';

const Footer = () => {
  const { t, lang } = useAppContext();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isRtl = lang === 'ar';

  return (
    <footer className="bg-primary text-background pt-24 pb-12 border-t border-white/5 font-sans" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        
        {/* 1. UPPER SECTION - Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          
          {/* Brand & Newsletter */}
          <div className="col-span-1 md:col-span-6 space-y-8">
            <h2 className="text-3xl font-serif font-light tracking-[0.25em] uppercase text-white select-none">
              AURA
            </h2>
            <p className="text-neutral-400 text-xs max-w-md leading-relaxed font-sans font-light">
              {t('footer.tagline')}
            </p>
            
            {/* Subscription Form */}
            <form onSubmit={handleSubscribe} className="space-y-3 max-w-sm pt-2">
              <div className="relative flex items-center border-b border-neutral-600 focus-within:border-white transition-colors py-2">
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('footer.emailPlaceholder')}
                  className="bg-transparent pb-1 text-xs text-white font-sans placeholder:text-neutral-500 outline-none w-full focus:outline-none" 
                />
                <button 
                  type="submit"
                  className={`absolute top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors p-1 ${isRtl ? 'left-0' : 'right-0'}`}
                  aria-label="Subscribe"
                >
                  <ArrowRight size={14} strokeWidth={1.5} className={isRtl ? 'rotate-180' : ''} />
                </button>
              </div>
              {subscribed && (
                <p className="text-[10px] text-accent tracking-wider uppercase font-medium">
                  {isRtl ? 'شكراً لاشتراكك في AURA ✓' : 'Thank you for joining AURA ✓'}
                </p>
              )}
            </form>

            {/* Social Links */}
            <div className="flex gap-6 pt-2 text-[11px] tracking-widest uppercase font-light text-neutral-400">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">Facebook</a>
              <a href="#" className="hover:text-white transition-colors">X</a>
            </div>
          </div>

          <div className="hidden md:block md:col-span-1"></div>

          {/* Shop Links */}
          <div className="col-span-1 md:col-span-2 space-y-6">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white">
              {t('footer.shop')}
            </h3>
            <ul className="space-y-4 text-xs font-light tracking-[0.05em] text-neutral-400">
              <li><Link to="/shop?category=skincare" className="hover:text-white transition-colors">{t('footer.skincare')}</Link></li>
              <li><Link to="/shop?category=makeup"   className="hover:text-white transition-colors">{t('footer.makeup')}</Link></li>
              <li><Link to="/shop?category=haircare" className="hover:text-white transition-colors">{t('footer.haircare')}</Link></li>
              <li><Link to="/shop"                   className="hover:text-white transition-colors">{t('footer.allProducts')}</Link></li>
            </ul>
          </div>

          {/* About Links */}
          <div className="col-span-1 md:col-span-3 space-y-6">
            <h3 className="text-xs font-semibold tracking-[0.2em] uppercase text-white">
              {t('footer.about')}
            </h3>
            <ul className="space-y-4 text-xs font-light tracking-[0.05em] text-neutral-400">
              <li><Link to="/"      className="hover:text-white transition-colors">{t('footer.ourStory')}</Link></li>
              <li><Link to="/"      className="hover:text-white transition-colors">{t('footer.ingredients')}</Link></li>
              <li><Link to="/"      className="hover:text-white transition-colors">{t('footer.sustainability')}</Link></li>
              <li><Link to="/quiz"  className="hover:text-white transition-colors">{t('footer.aiRoutine')}</Link></li>
            </ul>
          </div>
        </div>

        {/* 2. CREATIVE STATEMENT SECTION (الجملة الكبيرة الكرييتف الفاخرة) */}
        <div className="border-t border-white/5 pt-12 pb-6 select-none overflow-hidden">
          <h1 className="text-[11vw] sm:text-[9vw] font-serif font-light text-white/10 leading-none tracking-tighter text-center uppercase whitespace-nowrap">
            {isRtl ? 'الجمال الذكي والنقاء المطلق' : 'INTELLIGENT CLEAN BEAUTY'}
          </h1>
        </div>

        {/* 3. LOWER BOTTOM SECTION - Copyright & Scroll to Top */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] tracking-widest uppercase text-neutral-500 font-sans w-full">
          
          {/* Rights */}
          <div className="order-2 md:order-1 text-center md:text-right">
            &copy; {new Date().getFullYear()} {t('footer.rights')}
          </div>
          
          {/* Legal Links */}
          <div className="flex gap-8 order-1 md:order-2">
            <Link to="/" className="hover:text-white transition-colors">{t('footer.privacy')}</Link>
            <Link to="/" className="hover:text-white transition-colors">{t('footer.terms')}</Link>
          </div>

          {/* Return to Top Button (مؤمن وواضح تماماً) */}
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 group text-neutral-400 hover:text-white transition-colors uppercase tracking-[0.2em] focus:outline-none order-3"
          >
            <span>{isRtl ? 'للأعلى' : 'Top'}</span>
            <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;