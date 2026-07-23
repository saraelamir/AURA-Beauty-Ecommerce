import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Package, ShoppingBag, DollarSign, Plus, Pencil, Trash2, Menu, X, Tag } from 'lucide-react';
import {
  sellerGetDashboard, sellerGetProducts, sellerGetOrders, deleteProduct,
  sellerUpdateOrderStatus, sellerGetCoupons, sellerCreateCoupon, sellerDeleteCoupon,
} from '../../utils/api';
import { useAppContext } from '../../context/AppContext';
import { Spinner } from '../../components/Loader';
import Sidebar       from '../../components/shared/Sidebar';
import Toast         from '../../components/shared/Toast';
import ConfirmDialog from '../../components/shared/ConfirmDialog';
import StatCard      from '../../components/shared/StatCard';
import ProductModal  from './components/ProductModal';
import CouponsPanel  from '../admin/components/CouponsPanel';

const NAV_ITEMS = [
  { key: 'overview', icon: LayoutDashboard, en: 'Overview', ar: 'نظرة عامة' },
  { key: 'products', icon: Package,         en: 'Products', ar: 'المنتجات' },
  { key: 'orders',   icon: ShoppingBag,     en: 'Orders',   ar: 'الطلبات' },
  { key: 'coupons',  icon: Tag,             en: 'Coupons',  ar: 'الكوبونات' },
];

const STATUS_COLOR = {
  pending:    'text-yellow-700 bg-yellow-100 border-yellow-200',
  processing: 'text-blue-700   bg-blue-100 border-blue-200',
  shipped:    'text-purple-700 bg-purple-100 border-purple-200',
  delivered:  'text-green-700  bg-green-100 border-green-200',
  cancelled:  'text-red-700    bg-red-100 border-red-200',
};

export default function SellerDashboard() {
  const { isRTL } = useAppContext();
  const L = (en, ar) => isRTL ? ar : en;

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tab,         setTab]         = useState('overview');
  const [metrics,     setMetrics]     = useState(null);
  const [products,    setProducts]    = useState([]);
  const [orders,      setOrders]      = useState([]);
  const [coupons,     setCoupons]     = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [modal,       setModal]       = useState(null);
  const [toast,       setToast]       = useState(null);
  const [confirm,     setConfirm]     = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [dR, pR, oR, cR] = await Promise.allSettled([sellerGetDashboard(), sellerGetProducts(), sellerGetOrders(), sellerGetCoupons()]);
        if (dR.status==='fulfilled') setMetrics(dR.value.data.metrics);
        if (pR.status==='fulfilled') setProducts(pR.value.data.products || []);
        if (oR.status==='fulfilled') setOrders(oR.value.data.orders || []);
        if (cR.status==='fulfilled') setCoupons(cR.value.data.coupons || []);
      } catch {}
      finally { setLoading(false); }
    })();
  }, []);

  // 🔄 تغيير حالة الأوردر من السيلر
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await sellerUpdateOrderStatus(orderId, newStatus);
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
      showToast(L('Order status updated.','تم تحديث حالة الطلب.'), 'success');
    } catch (err) {
      showToast(err.response?.data?.message || L('Failed to update status.','فشل تغيير حالة الطلب.'), 'error');
    }
  };

  const handleSave = (saved, action) => {
    if (action==='create') setProducts(p => [saved, ...p]);
    else setProducts(p => p.map(x => x._id===saved._id ? saved : x));
    showToast(action==='create' ? L('Product added successfully!','تم إضافة المنتج بنجاح!') : L('Product updated successfully!','تم تحديث المنتج بنجاح!'), 'success');
  };

  const handleDelete = (id) => {
    setConfirm({
      message: L('This product will be permanently deleted.', 'سيتم حذف هذا المنتج نهائياً.'),
      onConfirm: async () => {
        try {
          await deleteProduct(id);
          setProducts(p => p.filter(x => x._id!==id));
          showToast(L('Product deleted.','تم حذف المنتج.'), 'success');
        } catch {
          showToast(L('Failed to delete.','فشل الحذف.'), 'error');
        } finally { setConfirm(null); }
      }
    });
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><Spinner/></div>;

  return (
    <>
      <AnimatePresence>
        {toast   && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)}/>}
        {confirm && <ConfirmDialog message={confirm.message} onConfirm={confirm.onConfirm} onCancel={() => setConfirm(null)} isRTL={isRTL}/>}
      </AnimatePresence>

      {modal && (
        <ProductModal
          product={modal==='create' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
          onError={(msg) => showToast(msg, 'error')}
          isRTL={isRTL}
        />
      )}

      <div className="flex bg-gray-50 min-h-screen -mt-[72px]" dir={isRTL?'rtl':'ltr'} style={{ paddingTop:72 }}>

        {/* Sidebar */}
        {sidebarOpen && (
          <Sidebar
            navItems={NAV_ITEMS}
            activeTab={tab}
            onTabChange={setTab}
            panelLabel="Seller Panel"
            isRTL={isRTL}
          />
        )}

        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-[72px] z-10 bg-white border-b border-gray-200 px-5 py-3 flex items-center gap-4">
            <button onClick={() => setSidebarOpen(p => !p)}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-lightGray transition-colors text-primary flex-shrink-0">
              {sidebarOpen ? <X size={18}/> : <Menu size={18}/>}
            </button>
            <div className="min-w-0">
              <h1 className="text-base font-medium text-primary truncate">
                {NAV_ITEMS.find(n => n.key===tab)?.[isRTL?'ar':'en']}
              </h1>
              <p className="text-xs text-secondary hidden sm:block">
                {new Date().toLocaleDateString(isRTL?'ar-EG':'en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
              </p>
            </div>
            {tab==='products' && (
              <button onClick={() => setModal('create')}
                className="ms-auto flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-full text-xs font-medium hover:bg-primary/90 transition-colors">
                <Plus size={14}/> {L('Add Product','إضافة منتج')}
              </button>
            )}
          </header>

          <main className="flex-1 p-6 overflow-auto">

            {/* Overview */}
            {tab==='overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <StatCard icon={Package}     label={L('My Products','منتجاتي')} value={metrics?.products}                      color="bg-blue-500"/>
                  <StatCard icon={ShoppingBag} label={L('My Orders','طلباتي')}    value={metrics?.orders}                        color="bg-purple-500"/>
                  <StatCard icon={DollarSign}  label={L('Revenue','الإيرادات')}   value={`$${(metrics?.revenue||0).toFixed(2)}`} color="bg-green-500"/>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-sm font-medium text-primary mb-4">{L('Recent Products','أحدث المنتجات')}</h3>
                    {products.length===0
                      ? <div className="flex flex-col items-center py-8 text-secondary gap-2"><Package size={32} className="opacity-25"/><p className="text-sm">{L('No products yet.','لا يوجد منتجات بعد.')}</p></div>
                      : <div className="divide-y divide-gray-100">
                          {products.slice(0,5).map(p => (
                            <div key={p._id} className="flex items-center gap-3 py-3">
                              <div className="w-10 h-12 bg-lightGray rounded-lg overflow-hidden flex-shrink-0">
                                <img src={p.images?.[0]||'https://placehold.co/80x96?text=P'} alt={p.name} className="w-full h-full object-cover"/>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-primary truncate">{p.name}</p>
                                <p className="text-xs text-secondary">${p.price} · {L('Stock','مخزون')}: {p.stockQuantity}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                    }
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="text-sm font-medium text-primary mb-4">{L('Recent Orders','أحدث الطلبات')}</h3>
                    {orders.length===0
                      ? <div className="flex flex-col items-center py-8 text-secondary gap-2"><ShoppingBag size={32} className="opacity-25"/><p className="text-sm">{L('No orders yet.','لا يوجد طلبات بعد.')}</p></div>
                      : <div className="divide-y divide-gray-100">
                          {orders.slice(0,5).map(o => (
                            <div key={o._id} className="flex items-center justify-between py-3">
                              <div><p className="text-sm font-medium text-primary">#{o._id.slice(-8).toUpperCase()}</p><p className="text-xs text-secondary">{o.user?.name||'—'}</p></div>
                              <div className="flex items-center gap-2">
                                <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLOR[o.status]||'bg-gray-100 text-gray-600'}`}>{o.status}</span>
                                <span className="text-sm font-medium">${o.total?.toFixed(2)}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                    }
                  </div>
                </div>
              </div>
            )}

            {/* Products */}
            {tab==='products' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-100 text-sm text-secondary">{products.length} {L('products','منتج')}</div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>{[L('Product','المنتج'),L('Price','السعر'),L('Stock','المخزون'),L('Category','الفئة'),L('Status','الحالة'),L('Actions','إجراء')].map(h=>(
                        <th key={h} className="text-start px-4 py-3 text-xs font-medium text-secondary uppercase tracking-wide">{h}</th>
                      ))}</tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {products.length===0
                        ? <tr><td colSpan={6} className="px-4 py-12 text-center text-secondary">{L('No products yet.','لا يوجد منتجات بعد.')}</td></tr>
                        : products.map(p => (
                          <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-12 bg-lightGray rounded-lg overflow-hidden flex-shrink-0">
                                  <img src={p.images?.[0]||'https://placehold.co/80x96?text=P'} alt={p.name} className="w-full h-full object-cover"/>
                                </div>
                                <p className="font-medium text-primary line-clamp-1 max-w-[160px]">{p.name}</p>
                              </div>
                            </td>
                            <td className="px-4 py-3 font-medium">${p.price}</td>
                            <td className="px-4 py-3">
                              <span className={`text-xs px-2 py-0.5 rounded-full ${p.stockQuantity>0?'bg-green-100 text-green-700':'bg-red-100 text-red-500'}`}>
                                {p.stockQuantity>0 ? p.stockQuantity : L('Out','نفد')}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-secondary capitalize">
                              {typeof p.category === 'object' ? p.category?.name : (p.category || '—')}
                            </td>
                            <td className="px-4 py-3">
                              <span className={`text-xs px-2 py-0.5 rounded-full ${p.isActive?'bg-green-100 text-green-700':'bg-gray-100 text-gray-500'}`}>
                                {p.isActive ? L('Active','نشط') : L('Inactive','غير نشط')}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1">
                                <button onClick={() => setModal(p)}
                                  className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full text-blue-600 hover:bg-blue-50 transition-colors">
                                  <Pencil size={11}/> {L('Edit','تعديل')}
                                </button>
                                <button onClick={() => handleDelete(p._id)}
                                  className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full text-red-500 hover:bg-red-50 transition-colors">
                                  <Trash2 size={11}/> {L('Delete','حذف')}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Orders */}
            {tab==='orders' && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-100 text-sm text-secondary">{orders.length} {L('orders','طلب')}</div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>{[L('Order ID','رقم الطلب'),L('Customer','العميل'),L('Total','الإجمالي'),L('Payment','الدفع'),L('Status','الحالة'),L('Date','التاريخ')].map(h=>(
                        <th key={h} className="text-start px-4 py-3 text-xs font-medium text-secondary uppercase tracking-wide">{h}</th>
                      ))}</tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {orders.length===0
                        ? <tr><td colSpan={6} className="px-4 py-12 text-center text-secondary">{L('No orders yet.','لا يوجد طلبات بعد.')}</td></tr>
                        : orders.map(o => (
                          <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-4 py-3 font-mono text-xs text-secondary">#{o._id.slice(-8).toUpperCase()}</td>
                            <td className="px-4 py-3 font-medium text-primary">{o.user?.name||o.user?.email||'—'}</td>
                            <td className="px-4 py-3 font-medium">${o.total?.toFixed(2)}</td>
                            <td className="px-4 py-3 capitalize text-secondary">{o.paymentMethod}</td>
                            <td className="px-4 py-3">
                              <select
                                value={o.status}
                                onChange={(e) => handleStatusChange(o._id, e.target.value)}
                                className={`text-xs px-2.5 py-1 rounded-full font-medium border focus:outline-none cursor-pointer transition-colors capitalize ${STATUS_COLOR[o.status] || 'bg-gray-100 text-gray-600 border-gray-200'}`}
                              >
                                <option value="pending">{L('Pending','قيد الانتظار')}</option>
                                <option value="processing">{L('Processing','قيد المعالجة')}</option>
                                <option value="shipped">{L('Shipped','تم الشحن')}</option>
                                <option value="delivered">{L('Delivered','تم التوصيل')}</option>
                              </select>
                            </td>
                            <td className="px-4 py-3 text-secondary text-xs">{new Date(o.createdAt).toLocaleDateString()}</td>
                          </tr>
                        ))
                      }
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Coupons */}
            {tab==='coupons' && (
              <CouponsPanel
                coupons={coupons}
                setCoupons={setCoupons}
                isRTL={isRTL}
                createFn={sellerCreateCoupon}
                deleteFn={sellerDeleteCoupon}
              />
            )}

          </main>
        </div>
      </div>
    </>
  );
}