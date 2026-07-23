import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, X, ShieldCheck, ArrowRight, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import Button from '../components/Button';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartLoading, t, lang } = useAppContext();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-36 px-6 bg-background min-h-[70vh]">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center flex flex-col items-center max-w-sm"
        >
          <div className="w-12 h-12 bg-lightGray rounded-full flex items-center justify-center text-secondary mb-6 shadow-sm">
            <ShoppingBag size={20} strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-serif font-light text-primary mb-4 uppercase tracking-widest">
            {t('cart.empty')}
          </h1>
          <p className="text-secondary text-xs leading-relaxed mb-8 font-sans font-light">
            {lang === 'ar' 
              ? 'حقيبتك فارغة حالياً. تصفحي مجموعاتنا الحصرية لاختيار روتينك الفاخر.'
              : 'Your shopping bag is currently empty. Explore our signature collections to find your perfect routine.'}
          </p>
          <Link to="/shop">
            <Button>{t('cart.continueShopping')}</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen pt-32 pb-24 font-sans">
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
        
        {/* Header Title */}
        <div className="mb-14 border-b border-primary/5 pb-8">
          <p className="text-[10px] tracking-[0.35em] uppercase text-secondary mb-2">
            {lang === 'ar' ? 'سلة التسوق الخاصة بك' : 'YOUR SHOPPING BAG'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-primary uppercase flex items-baseline gap-2">
            <span>{t('cart.title')}</span>
            <span className="text-sm font-sans font-normal text-secondary">({cart.length})</span>
          </h1>
        </div>

        {/* Split screen body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Items List */}
          <div className="lg:col-span-7 space-y-8 select-none">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div 
                  key={item._id} 
                  layout 
                  initial={{ opacity: 0, y: 15 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="flex gap-6 border-b border-primary/5 pb-8 last:border-b-0"
                >
                  {/* Photo thumbnail aspect-[3/4] */}
                  <Link to={`/product/${item._id}`} className="w-20 sm:w-24 aspect-[3/4] bg-lightGray rounded-lg overflow-hidden flex-shrink-0 border border-primary/5">
                    <img 
                      src={item.images?.[0] || item.imageUrl || `https://images.unsplash.com/photo-1591134608223-67005960e763?q=80&w=200&auto=format&fit=crop`}
                      alt={item.name} 
                      className="w-full h-full object-cover" 
                    />
                  </Link>

                  {/* Details column */}
                  <div className="flex-grow flex flex-col justify-between py-1">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <Link to={`/product/${item._id}`} className="text-sm sm:text-base font-serif font-light text-primary hover:text-primary/70 transition-colors line-clamp-1">
                          {item.name}
                        </Link>
                        <p className="text-[10px] tracking-wider uppercase text-secondary font-medium mt-1">
                          {item.category?.name || item.category || ''}
                        </p>
                      </div>
                      
                      <button 
                        onClick={() => removeFromCart(item._id)} 
                        className="text-secondary hover:text-red-500 p-1 focus:outline-none transition-colors"
                        aria-label="Remove item"
                      >
                        <X size={15} strokeWidth={1.8} />
                      </button>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      {/* Slim counter control */}
                      <div className="flex items-center border border-primary/10 rounded-md p-1 bg-lightGray/20">
                        <button 
                          onClick={() => updateQuantity(item._id, item.quantity - 1)} 
                          className="text-secondary hover:text-primary p-1.5 focus:outline-none transition-colors"
                        >
                          <Minus size={11} strokeWidth={2} />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold font-sans">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item._id, item.quantity + 1)} 
                          className="text-secondary hover:text-primary p-1.5 focus:outline-none transition-colors"
                        >
                          <Plus size={11} strokeWidth={2} />
                        </button>
                      </div>

                      <p className="text-sm font-semibold text-primary tracking-wide">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Right Column: Order Summary sticky card */}
          <div className="lg:col-span-5">
            <div className="border border-primary/5 rounded-2xl p-8 sticky top-28 bg-lightGray/25 shadow-sm">
              <h2 className="text-xs font-bold tracking-[0.25em] uppercase text-primary mb-6 pb-4 border-b border-primary/5">
                {t('cart.summary')}
              </h2>
              
              <div className="space-y-4 text-xs font-medium tracking-wide text-secondary mb-6 pb-6 border-b border-primary/5 font-sans">
                <div className="flex justify-between">
                  <span>{t('cart.subtotal')}</span>
                  <span className="text-primary font-semibold">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{lang === 'ar' ? 'تكلفة الشحن' : 'Shipping'}</span>
                  <span className="text-green-600 font-semibold uppercase tracking-wider">{lang === 'ar' ? 'مجاني' : 'FREE'}</span>
                </div>
              </div>

              <div className="flex justify-between text-base font-semibold text-primary mb-8 font-sans">
                <span className="font-serif font-light tracking-wider uppercase">{t('cart.total')}</span>
                <span className="tracking-wide">${cartTotal.toFixed(2)}</span>
              </div>

              <Button 
                onClick={() => navigate('/checkout')} 
                className="w-full flex items-center justify-center gap-2 group py-4 text-xs font-semibold tracking-widest uppercase" 
                disabled={cartLoading}
              >
                <span>{cartLoading ? t('common.loading') : t('cart.checkout')}</span>
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
              </Button>

              {/* Secure Lock Badges */}
              <div className="mt-8 flex items-center justify-center gap-2 text-[10px] tracking-[0.1em] uppercase text-secondary font-medium select-none">
                <ShieldCheck size={14} className="text-secondary/70" strokeWidth={1.5} />
                <span>{lang === 'ar' ? 'دفع آمن ومشفر 100%' : '100% Secure & Encrypted checkout'}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
