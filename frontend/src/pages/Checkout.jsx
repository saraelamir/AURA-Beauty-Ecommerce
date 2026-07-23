import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Tag, CheckCircle2, ChevronDown, Lock, ShieldCheck, CreditCard, Truck } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useAppContext } from '../context/AppContext';
import { createOrder, getCoupons } from '../utils/api';
import api from '../utils/api';
import Button from '../components/Button';

const stripePromise = loadStripe('pk_test_51Tf6DKDGE3LGLEynpY54KjRfOe1g8rpUarNyUWvwKT8Sd0XoLfbQMIUroSt03Uuj5y5ZFJ6DKuTAuR9zW2m0Mhe100QQGUKVYd');

/* ─── Inner form (needs Stripe context) ─────────────── */
const CheckoutForm = () => {
  const { cart, cartTotal, clearCart, isLoggedIn, user, t, lang } = useAppContext();
  const navigate  = useNavigate();
  const stripe    = useStripe();
  const elements  = useElements();

  const [loading,        setLoading]        = useState(false);
  const [success,        setSuccess]        = useState(false);
  const [error,          setError]          = useState('');
  const [coupons,        setCoupons]        = useState([]);
  const [selectedCoupon, setSelectedCoupon] = useState(null);
  const [couponOpen,     setCouponOpen]     = useState(false);
  const [discount,       setDiscount]       = useState(0);
  const [paymentMethod,  setPaymentMethod]  = useState('cod');
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: user?.email || '',
    address: user?.address || '', city: '', postal: '',
  });

  const set   = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
  const total = cartTotal - discount;

  useEffect(() => {
    getCoupons().then(res => {
      const now   = new Date();
      const valid = (res.data.coupons || []).filter(c => c.active && new Date(c.expiresAt) > now);
      setCoupons(valid);
    }).catch(() => {});
  }, []);

  const handleSelectCoupon = (coupon) => {
    if (selectedCoupon?._id === coupon._id) { 
      setSelectedCoupon(null); 
      setDiscount(0); 
    } else { 
      setSelectedCoupon(coupon); 
      setDiscount((cartTotal * coupon.discountPercent) / 100); 
    }
    setCouponOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!isLoggedIn) { navigate('/login', { state: { from: '/checkout' } }); return; }
    setLoading(true); setError('');

    try {
      const shippingAddress = `${form.firstName} ${form.lastName}, ${form.address}, ${form.city} ${form.postal}`;

      if (paymentMethod === 'stripe') {
        const intentRes = await api.post('/api/orders/payment-intent', { amount: total });
        const clientSecret = intentRes.data.clientSecret;

        const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
          payment_method: { card: elements.getElement(CardElement) },
        });

        if (stripeError) { setError(stripeError.message); setLoading(false); return; }

        await createOrder({ shippingAddress, paymentMethod: 'stripe', couponCode: selectedCoupon?.code, paymentIntentId: paymentIntent.id });
      } else {
        await createOrder({ shippingAddress, paymentMethod, couponCode: selectedCoupon?.code });
      }

      clearCart();
      setSuccess(true);
      setTimeout(() => navigate('/orders'), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || t('common.error'));
    } finally { setLoading(false); }
  };

  if (success) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-36 px-6 bg-background min-h-[75vh]">
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }} 
          className="text-center max-w-sm flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center text-green-600 mb-6 shadow-sm">
            <CheckCircle2 size={32} strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-serif font-light text-primary mb-4 uppercase tracking-widest">
            {t('checkout.confirmed')}
          </h1>
          <p className="text-secondary text-xs leading-relaxed mb-1 font-sans font-light">
            {t('checkout.confirmedSub')}
          </p>
          <p className="text-[10px] text-secondary/70 tracking-widest uppercase font-bold mt-6">
            {t('checkout.redirecting')}
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 lg:px-12 py-12 max-w-5xl">
      
      {/* Title */}
      <div className="mb-14 text-center">
        <p className="text-[10px] tracking-[0.35em] uppercase text-secondary mb-3">
          {lang === 'ar' ? 'إنهاء الطلبية الآمن' : 'SECURE ORDER CHECKOUT'}
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-primary uppercase">
          {t('checkout.title')}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

        {/* Left Columns: Forms */}
        <div className="lg:col-span-7 space-y-12 select-none">

          {/* 1. Shipping Section */}
          <div className="space-y-6">
            <h2 className="text-xs font-bold tracking-[0.25em] uppercase text-primary pb-3 border-b border-primary/5 flex items-center gap-2">
              <Truck size={14} className="text-secondary/70" strokeWidth={1.5} />
              <span>{t('checkout.shipping')}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans">
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-secondary font-bold pl-1">{t('checkout.firstName')}</label>
                <input required value={form.firstName} onChange={set('firstName')}
                  className="w-full bg-lightGray/35 border border-primary/10 rounded-lg px-4 py-3 text-xs text-primary focus:outline-none focus:border-primary/30" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-secondary font-bold pl-1">{t('checkout.lastName')}</label>
                <input required value={form.lastName} onChange={set('lastName')}
                  className="w-full bg-lightGray/35 border border-primary/10 rounded-lg px-4 py-3 text-xs text-primary focus:outline-none focus:border-primary/30" />
              </div>
              <div className="sm:col-span-2 space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-secondary font-bold pl-1">{t('checkout.email')}</label>
                <input required type="email" value={form.email} onChange={set('email')}
                  className="w-full bg-lightGray/35 border border-primary/10 rounded-lg px-4 py-3 text-xs text-primary focus:outline-none focus:border-primary/30" />
              </div>
              <div className="sm:col-span-2 space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-secondary font-bold pl-1">{t('checkout.address')}</label>
                <input required value={form.address} onChange={set('address')}
                  className="w-full bg-lightGray/35 border border-primary/10 rounded-lg px-4 py-3 text-xs text-primary focus:outline-none focus:border-primary/30" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-secondary font-bold pl-1">{t('checkout.city')}</label>
                <input required value={form.city} onChange={set('city')}
                  className="w-full bg-lightGray/35 border border-primary/10 rounded-lg px-4 py-3 text-xs text-primary focus:outline-none focus:border-primary/30" />
              </div>
              <div className="space-y-1">
                <label className="text-[9px] uppercase tracking-wider text-secondary font-bold pl-1">{t('checkout.postal')}</label>
                <input required value={form.postal} onChange={set('postal')}
                  className="w-full bg-lightGray/35 border border-primary/10 rounded-lg px-4 py-3 text-xs text-primary focus:outline-none focus:border-primary/30" />
              </div>
            </div>
          </div>

          {/* 2. Payment Section */}
          <div className="space-y-6">
            <h2 className="text-xs font-bold tracking-[0.25em] uppercase text-primary pb-3 border-b border-primary/5 flex items-center gap-2">
              <CreditCard size={14} className="text-secondary/70" strokeWidth={1.5} />
              <span>{t('checkout.payment')}</span>
            </h2>
            
            <div className="grid grid-cols-2 gap-3 font-sans">
              {[
                { val: 'cod', label: t('checkout.cod') },
                { val: 'stripe', label: t('checkout.card') }
              ].map(({ val, label }) => {
                const isSelected = paymentMethod === val;
                return (
                  <button 
                    key={val} 
                    type="button" 
                    onClick={() => setPaymentMethod(val)}
                    className={`py-3.5 px-4 rounded-xl border text-xs font-semibold tracking-wider uppercase transition-all focus:outline-none ${
                      isSelected 
                        ? 'border-primary bg-primary text-background shadow-md' 
                        : 'border-primary/10 text-primary bg-background hover:border-primary/30'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Stripe Card Wrapper */}
            {paymentMethod === 'stripe' && (
              <div className="bg-lightGray/30 border border-primary/5 rounded-xl p-5 space-y-4">
                <div className="flex items-center gap-2 text-[10px] text-secondary font-semibold uppercase tracking-wider">
                  <Lock size={12} className="text-secondary/70" strokeWidth={1.8} />
                  <span>Secured by Stripe — card information is fully encrypted</span>
                </div>
                
                <div className="bg-background border border-primary/10 rounded-lg px-4 py-3.5 shadow-inner">
                  <CardElement options={{
                    style: {
                      base: { 
                        fontSize: '13px', 
                        fontFamily: 'Outfit, sans-serif',
                        color: '#0F0E0E', 
                        '::placeholder': { color: '#9c9896' } 
                      },
                      invalid: { color: '#ef4444' },
                    },
                    hidePostalCode: true,
                  }}/>
                </div>
              </div>
            )}
          </div>

          {/* 3. Coupon Selection */}
          {coupons.length > 0 && (
            <div className="space-y-5">
              <h2 className="text-xs font-bold tracking-[0.25em] uppercase text-primary pb-3 border-b border-primary/5 flex items-center gap-2">
                <Tag size={13} className="text-secondary/70" strokeWidth={1.5} />
                <span>{t('checkout.coupon')}</span>
              </h2>
              
              <div className="relative font-sans">
                <button 
                  type="button" 
                  onClick={() => setCouponOpen(!couponOpen)}
                  className="w-full flex items-center justify-between border border-primary/10 bg-lightGray/25 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-primary/30"
                >
                  <span className="flex items-center gap-2">
                    {selectedCoupon ? (
                      <span className="font-semibold text-primary uppercase">
                        {selectedCoupon.code} — {selectedCoupon.discountPercent}% off
                      </span>
                    ) : (
                      <span className="text-secondary/60">
                        {t('checkout.couponPlaceholder')}
                      </span>
                    )}
                  </span>
                  <ChevronDown size={14} className={`text-secondary transition-transform duration-300 ${couponOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {couponOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }} 
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-background rounded-xl shadow-xl border border-primary/5 overflow-hidden z-10"
                    >
                      {selectedCoupon && (
                        <button 
                          type="button" 
                          onClick={() => { setSelectedCoupon(null); setDiscount(0); setCouponOpen(false); }}
                          className="w-full px-4 py-3 text-left text-xs text-red-500 font-bold hover:bg-red-50/50 transition-colors border-b border-primary/5"
                        >
                          ✕ Remove coupon
                        </button>
                      )}
                      {coupons.map(c => (
                        <button 
                          key={c._id} 
                          type="button" 
                          onClick={() => handleSelectCoupon(c)}
                          className={`w-full flex items-center justify-between px-4 py-3 text-xs hover:bg-lightGray transition-colors ${
                            selectedCoupon?._id === c._id ? 'bg-lightGray font-semibold' : ''
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-mono text-[10px] tracking-wider text-primary bg-lightGray px-2 py-0.5 rounded border border-primary/5 uppercase">
                              {c.code}
                            </span>
                            <span className="text-green-600 font-bold">{c.discountPercent}% OFF</span>
                          </span>
                          <span className="text-[10px] text-secondary/60">
                            Expires {new Date(c.expiresAt).toLocaleDateString()}
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {selectedCoupon && (
                <p className="text-xs text-green-600 font-semibold bg-green-50 p-2.5 rounded-lg inline-block">
                  ✓ Saved ${discount.toFixed(2)} with coupon {selectedCoupon.code}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Right Column: Order Summary widget */}
        <div className="lg:col-span-5">
          <div className="border border-primary/5 rounded-2xl p-6 bg-lightGray/25 sticky top-28 shadow-sm">
            <h2 className="text-xs font-bold tracking-[0.25em] uppercase text-primary mb-5 pb-3 border-b border-primary/5">
              {t('cart.summary')}
            </h2>
            
            {/* Items short preview list */}
            <div className="space-y-4 max-h-48 overflow-y-auto mb-6 pb-4 border-b border-primary/5 pr-1 font-sans">
              {cart.map(item => (
                <div key={item._id} className="flex justify-between text-xs font-medium text-secondary">
                  <span className="truncate mr-3">{item.name} <span className="text-secondary/60 text-[10px]">× {item.quantity}</span></span>
                  <span className="text-primary font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Calculations lines */}
            <div className="space-y-3.5 text-xs font-medium tracking-wide text-secondary mb-6 pb-6 border-b border-primary/5 font-sans">
              <div className="flex justify-between">
                <span>{t('cart.subtotal')}</span>
                <span className="text-primary">${cartTotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600 font-semibold">
                  <span>{t('checkout.discount')} ({selectedCoupon?.code})</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>{lang === 'ar' ? 'تكلفة الشحن' : 'Shipping'}</span>
                <span className="text-green-600 uppercase tracking-wider">{t('common.free')}</span>
              </div>
            </div>

            {/* Order Total */}
            <div className="flex justify-between text-base font-semibold text-primary mb-6 font-sans">
              <span className="font-serif font-light tracking-wider uppercase">{t('cart.total')}</span>
              <span className="tracking-wide">${total.toFixed(2)}</span>
            </div>

            {/* Error notifications */}
            {error && (
              <p className="text-xs text-red-500 font-semibold mb-5 bg-red-50 p-3 rounded-lg">
                {error}
              </p>
            )}

            {/* Order Action Button */}
            <Button 
              type="submit" 
              className="w-full py-4 text-xs font-bold tracking-widest uppercase" 
              disabled={loading || cart.length === 0 || (paymentMethod === 'stripe' && !stripe)}
            >
              {loading ? t('checkout.processing') : t('checkout.placeOrder')}
            </Button>

            {!isLoggedIn && (
              <p className="text-[10px] text-red-500 font-semibold text-center mt-3 tracking-wide uppercase">
                {t('checkout.loginRequired')}
              </p>
            )}

            {/* Security shield icon */}
            <div className="mt-6 flex items-center justify-center gap-1.5 text-[9px] uppercase tracking-wider text-secondary font-bold">
              <ShieldCheck size={13} className="text-secondary/70" />
              <span>Safe & Secure checkout</span>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
};

/* ─── Wrapper with Stripe Elements ──────────────────── */
const Checkout = () => (
  <Elements stripe={stripePromise}>
    <CheckoutForm/>
  </Elements>
);

export default Checkout;
