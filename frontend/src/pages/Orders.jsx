import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, ChevronDown, ChevronUp, ShoppingBag } from 'lucide-react';
import { getOrderHistory } from '../utils/api';
import { useAppContext } from '../context/AppContext';
import Button from '../components/Button';
import { Spinner } from '../components/Loader';

const statusStyles = {
  pending:    'bg-amber-50 text-amber-700 border border-amber-200',
  processing: 'bg-blue-50 text-blue-700 border border-blue-200',
  shipped:    'bg-purple-50 text-purple-700 border border-purple-200',
  delivered:  'bg-green-50 text-green-700 border border-green-200',
  cancelled:  'bg-red-50 text-red-500 border border-red-200',
};

const OrderCard = ({ order, t, lang }) => {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="border border-primary/5 rounded-2xl overflow-hidden bg-background shadow-sm font-sans"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 hover:bg-lightGray/20 transition-colors focus:outline-none"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-lightGray rounded-xl flex items-center justify-center">
            <Package size={16} className="text-secondary" strokeWidth={1.5}/>
          </div>
          <div className="text-left">
            <p className="text-xs font-bold text-primary tracking-wider uppercase">
              #{order._id.slice(-8).toUpperCase()}
            </p>
            <p className="text-[10px] text-secondary mt-0.5">
              {new Date(order.createdAt).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${statusStyles[order.status] || 'bg-gray-50 text-gray-500'}`}>
            {t(`orders.${order.status}`) || order.status}
          </span>
          <span className="text-sm font-semibold text-primary hidden sm:block">${order.total?.toFixed(2)}</span>
          {open ? <ChevronUp size={14} className="text-secondary" strokeWidth={1.5}/> : <ChevronDown size={14} className="text-secondary" strokeWidth={1.5}/>}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="overflow-hidden"
          >
            <div className="border-t border-primary/5 p-5 space-y-5 bg-lightGray/10">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-secondary font-bold mb-1">{t('orders.shippingAddress')}</p>
                  <p className="text-xs text-primary font-light leading-relaxed">{order.shippingAddress}</p>
                </div>
                <div>
                  <p className="text-[9px] uppercase tracking-widest text-secondary font-bold mb-1">{t('orders.paymentMethod')}</p>
                  <p className="text-xs text-primary capitalize font-medium">{order.paymentMethod}</p>
                </div>
              </div>
              <div className="space-y-3">
                {order.items?.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-12 h-14 bg-lightGray rounded-lg overflow-hidden flex-shrink-0 border border-primary/5">
                      <img src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1591134608223-67005960e763?q=80&w=100&auto=format&fit=crop'} alt={item.product?.name} className="w-full h-full object-cover"/>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-primary truncate">{item.product?.name || 'Product'}</p>
                      <p className="text-[10px] text-secondary mt-0.5">{t('common.qty')}: {item.quantity} · ${item.price?.toFixed(2)}</p>
                    </div>
                    <p className="text-xs font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="border-t border-primary/5 pt-3 flex justify-between">
                <span className="text-[10px] uppercase tracking-widest font-bold text-secondary">{t('cart.total')}</span>
                <span className="text-sm font-semibold text-primary">${order.total?.toFixed(2)}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Orders = () => {
  const { t, lang } = useAppContext();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrderHistory().then((res) => setOrders(res.data.orders || [])).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-[70vh] flex items-center justify-center bg-background"><Spinner /></div>;

  return (
    <div className="bg-background min-h-screen pt-32 pb-24 font-sans">
      <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
        <div className="mb-14 border-b border-primary/5 pb-8">
          <p className="text-[10px] tracking-[0.35em] uppercase text-secondary mb-2">{lang === 'ar' ? 'سجل مشترياتك' : 'YOUR ORDER HISTORY'}</p>
          <h1 className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-primary uppercase">{t('orders.title')}</h1>
        </div>
        {orders.length === 0 ? (
          <div className="text-center py-24 flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-lightGray flex items-center justify-center mb-6 shadow-sm">
              <ShoppingBag size={22} className="text-secondary" strokeWidth={1.5}/>
            </div>
            <p className="text-sm font-light text-secondary mb-8">{t('orders.empty')}</p>
            <Link to="/shop"><Button>{t('orders.startShopping')}</Button></Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => <OrderCard key={order._id} order={order} t={t} lang={lang}/>)}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
