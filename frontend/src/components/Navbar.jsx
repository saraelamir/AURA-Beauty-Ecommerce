import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, User, Heart, Package, LogOut, ChevronDown, Shield, Globe } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal,  setSearchVal]  = useState('');
  const [dropOpen,   setDropOpen]   = useState(false);
  const { cartCount, isLoggedIn, user, logout, isAdmin, isSeller, t, lang, switchLang, isRTL } = useAppContext();
  const navigate = useNavigate();
  const dropRef  = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchVal.trim()) { navigate(`/shop?search=${searchVal.trim()}`); setSearchOpen(false); setSearchVal(''); }
  };

  const handleLogout = () => { logout(); setDropOpen(false); navigate('/'); };

  const linkStyle = "relative py-1 text-xs font-medium tracking-[0.15em] uppercase text-primary hover:text-primary/70 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:origin-bottom-left hover:after:scale-x-100";

  return (
    <>
      <motion.header
        initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass py-4 shadow-sm' : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
          
          {/* Mobile menu trigger */}
          <div className="flex items-center gap-4 md:hidden">
            <button onClick={() => setMobileOpen(true)} className="text-primary hover:opacity-75 transition-opacity">
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/shop?category=skincare" className={linkStyle}>{t('nav.skincare')}</Link>
            <Link to="/shop?category=makeup"   className={linkStyle}>{t('nav.makeup')}</Link>
            <Link to="/shop?category=haircare" className={linkStyle}>{t('nav.haircare')}</Link>
          </nav>

          {/* Luxury Logo */}
          <Link 
            to="/" 
            className="absolute left-1/2 -translate-x-1/2 text-2xl lg:text-3xl font-serif font-light tracking-[0.25em] text-primary uppercase select-none hover:opacity-85 transition-opacity"
          >
            AURA
          </Link>

          {/* Right Menu Icons */}
          <div className="flex items-center gap-6">
            
            <Link 
              to="/quiz" 
              className="hidden md:block text-xs font-semibold tracking-[0.15em] uppercase text-primary border-b border-primary/40 pb-0.5 hover:border-primary transition-colors"
            >
              {t('nav.aiRoutine')}
            </Link>

            {/* Language Selection */}
            <button 
              onClick={() => switchLang(lang === 'en' ? 'ar' : 'en')}
              className="hidden md:flex items-center gap-1.5 text-xs font-semibold tracking-[0.1em] text-primary hover:text-primary/70 transition-colors border border-primary/15 rounded-full px-4 py-1.5 bg-background/30"
            >
              <Globe size={12} strokeWidth={1.5} />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            {/* Search Trigger */}
            <button 
              onClick={() => setSearchOpen(true)} 
              className="text-primary hover:text-primary/70 transition-colors hidden md:block"
              aria-label="Search"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>

            {/* Wishlist Link */}
            <Link 
              to="/wishlist" 
              className="relative text-primary hover:text-primary/70 transition-colors hidden md:block"
              aria-label="Wishlist"
            >
              <Heart size={18} strokeWidth={1.5} />
            </Link>

            {/* Shopping Bag */}
            <Link 
              to="/cart" 
              className="relative text-primary hover:text-primary/70 transition-colors py-1"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-primary text-background text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-sans font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Dropdown Profile */}
            {isLoggedIn ? (
              <div className="relative" ref={dropRef}>
                <button 
                  onClick={() => setDropOpen(!dropOpen)} 
                  className="flex items-center gap-1 text-primary hover:text-primary/70 transition-colors focus:outline-none"
                >
                  <div className="w-7 h-7 rounded-full bg-primary text-background flex items-center justify-center text-xs font-medium">
                    {user?.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <ChevronDown size={12} className={`transition-transform duration-300 ${dropOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {dropOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.98 }} 
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 12, scale: 0.98 }} 
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className={`absolute ${isRTL ? 'left-0' : 'right-0'} top-10 w-56 bg-background rounded-xl shadow-xl border border-primary/5 overflow-hidden z-[51]`}
                    >
                      <div className="px-5 py-4 border-b border-primary/5 bg-lightGray/40">
                        <p className="text-xs font-bold text-primary truncate tracking-wide font-sans">{user?.name}</p>
                        <p className="text-[10px] text-secondary truncate tracking-wide font-sans mt-0.5">{user?.email}</p>
                      </div>
                      <div className="py-1.5 font-sans">
                        <Link to="/profile"  onClick={() => setDropOpen(false)} className="flex items-center gap-3 px-5 py-3 text-xs tracking-wider uppercase text-primary hover:bg-lightGray transition-colors"><User size={13} strokeWidth={1.5}/> {t('nav.profile')}</Link>
                        <Link to="/wishlist" onClick={() => setDropOpen(false)} className="flex items-center gap-3 px-5 py-3 text-xs tracking-wider uppercase text-primary hover:bg-lightGray transition-colors"><Heart size={13} strokeWidth={1.5}/> {t('nav.wishlist')}</Link>
                        <Link to="/orders"   onClick={() => setDropOpen(false)} className="flex items-center gap-3 px-5 py-3 text-xs tracking-wider uppercase text-primary hover:bg-lightGray transition-colors"><Package size={13} strokeWidth={1.5}/> {t('nav.orders')}</Link>
                        {isAdmin && <Link to="/admin" onClick={() => setDropOpen(false)} className="flex items-center gap-3 px-5 py-3 text-xs tracking-wider uppercase text-primary hover:bg-lightGray transition-colors"><Shield size={13} strokeWidth={1.5}/> {t('nav.admin')}</Link>}
                        {isSeller && !isAdmin && <Link to="/seller" onClick={() => setDropOpen(false)} className="flex items-center gap-3 px-5 py-3 text-xs tracking-wider uppercase text-primary hover:bg-lightGray transition-colors"><Package size={13} strokeWidth={1.5}/> Seller Dashboard</Link>}
                        <div className="border-t border-primary/5 my-1" />
                        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-5 py-3 text-xs tracking-wider uppercase text-red-500 hover:bg-red-50/50 transition-colors text-left"><LogOut size={13} strokeWidth={1.5}/> {t('nav.logout')}</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="hidden md:flex items-center gap-1.5 text-primary hover:text-primary/70 transition-colors" aria-label="Sign In">
                <User size={18} strokeWidth={1.5} />
              </Link>
            )}
          </div>
        </div>
      </motion.header>

      {/* Luxury Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-md flex items-center justify-center px-6"
          >
            <button 
              onClick={() => setSearchOpen(false)} 
              className="absolute top-6 right-6 lg:top-8 lg:right-12 text-primary hover:opacity-75 transition-opacity"
              aria-label="Close search"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
            <form onSubmit={handleSearch} className="w-full max-w-2xl px-4">
              <input 
                autoFocus 
                value={searchVal} 
                onChange={(e) => setSearchVal(e.target.value)}
                placeholder={t('nav.search')} 
                dir={isRTL ? 'rtl' : 'ltr'}
                className="w-full text-2xl lg:text-4xl font-serif font-light bg-transparent border-b border-primary/30 outline-none pb-6 text-primary placeholder:text-primary/20 text-center tracking-wide focus:border-primary transition-colors" 
              />
              <p className="text-[10px] text-secondary tracking-[0.2em] uppercase text-center mt-4 font-sans select-none">
                {lang === 'ar' ? 'اضغط Enter للبحث' : 'Press Enter to Search'}
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Luxury Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 0.4 }} 
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="fixed inset-0 z-[55] bg-primary" 
              onClick={() => setMobileOpen(false)} 
            />
            <motion.div
              initial={{ x: isRTL ? '100%' : '-100%' }} 
              animate={{ x: 0 }}
              exit={{ x: isRTL ? '100%' : '-100%' }}
              transition={{ type: 'tween', duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`fixed top-0 ${isRTL ? 'right-0' : 'left-0'} h-full w-80 bg-background z-[60] shadow-2xl flex flex-col`}
            >
              <div className="flex items-center justify-between px-6 py-6 border-b border-primary/5 bg-lightGray/10">
                <span className="text-xl font-serif font-light tracking-[0.2em] text-primary uppercase">AURA</span>
                <button onClick={() => setMobileOpen(false)} className="text-primary hover:opacity-75 transition-opacity">
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>
              <nav className="flex flex-col py-6 overflow-y-auto flex-grow px-2">
                {[
                  ['/', 'home'],
                  ['/shop?category=skincare', 'skincare'],
                  ['/shop?category=makeup', 'makeup'],
                  ['/shop?category=haircare', 'haircare'],
                  ['/quiz', 'aiRoutine'],
                  ['/cart', 'cart']
                ].map(([href, key]) => (
                  <Link 
                    key={href} 
                    to={href} 
                    onClick={() => setMobileOpen(false)}
                    className="px-6 py-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary hover:bg-lightGray/40 transition-colors rounded-lg"
                  >
                    {t(`nav.${key}`)}
                  </Link>
                ))}
                
                <div className="border-t border-primary/5 my-4 mx-6" />

                {isLoggedIn ? (
                  <>
                    <Link to="/profile" onClick={() => setMobileOpen(false)} className="px-6 py-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary hover:bg-lightGray/40 transition-colors rounded-lg">{t('nav.profile')}</Link>
                    <Link to="/orders"   onClick={() => setMobileOpen(false)} className="px-6 py-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary hover:bg-lightGray/40 transition-colors rounded-lg">{t('nav.orders')}</Link>
                    {isAdmin && <Link to="/admin" onClick={() => setMobileOpen(false)} className="px-6 py-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary hover:bg-lightGray/40 transition-colors rounded-lg">{t('nav.admin')}</Link>}
                    <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="w-full text-left px-6 py-4 text-xs font-semibold tracking-[0.15em] uppercase text-red-500 hover:bg-red-50/40 transition-colors rounded-lg">{t('nav.logout')}</button>
                  </>
                ) : (
                  <Link to="/login" onClick={() => setMobileOpen(false)} className="px-6 py-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary hover:bg-lightGray/40 transition-colors rounded-lg">{t('nav.login')}</Link>
                )}
                
                {/* Language Picker in Mobile Drawer */}
                <button 
                  onClick={() => { switchLang(lang === 'en' ? 'ar' : 'en'); setMobileOpen(false); }}
                  className="px-6 py-4 text-xs font-semibold tracking-[0.15em] uppercase text-primary hover:bg-lightGray/40 transition-colors rounded-lg flex items-center gap-2 text-left"
                >
                  <Globe size={14} strokeWidth={1.5} /> 
                  <span>{lang === 'en' ? 'عربي' : 'English'}</span>
                </button>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;