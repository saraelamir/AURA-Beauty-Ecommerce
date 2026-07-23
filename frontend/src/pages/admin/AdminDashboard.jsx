import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, ShoppingBag, Tag, DollarSign, TrendingUp, Ban, CheckCircle, Trash2, Menu, X } from 'lucide-react';
import { adminGetUsers, adminGetOrders, blockUser, deleteUser, approveSeller, getCoupons, updateOrderStatus } from '../../utils/api';
import { useAppContext } from '../../context/AppContext';
import { Spinner } from '../../components/Loader';
import Sidebar      from '../../components/shared/Sidebar';
import StatCard     from '../../components/shared/StatCard';
import CouponsPanel from './components/CouponsPanel';

const NAV_ITEMS = [
  { key: 'overview', icon: LayoutDashboard, en: 'Overview', ar: 'نظرة عامة' },
  { key: 'users',    icon: Users,           en: 'Users',    ar: 'المستخدمون' },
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

export default function AdminDashboard() {
  const { isRTL } = useAppContext();
  const L = (en, ar) => isRTL ? ar : en;

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [tab,         setTab]         = useState('overview');
  const [users,       setUsers]       = useState([]);
  const [orders,      setOrders]      = useState([]);
  const [coupons,     setCoupons]     = useState([]);
  const [stats,       setStats]       = useState(null);
  const [loading,     setLoading]     = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [uR, oR, cR] = await Promise.allSettled([adminGetUsers(), adminGetOrders(), getCoupons()]);
        const u = uR.status==='fulfilled' ? uR.value.data.users   || [] : [];
        const o = oR.status==='fulfilled' ? oR.value.data.orders  || [] : [];
        const c = cR.status==='fulfilled' ? cR.value.data.coupons || [] : [];
        setUsers(u); setOrders(o); setCoupons(c);
        setStats({ 
          totalUsers: u.length, 
          totalOrders: o.length, 
          totalRevenue: o.reduce((s,x) => s+(x.total||0),0).toFixed(2), 
          pending: o.filter(x=>x.status==='pending').length 
        });
      } catch {}
      finally { setLoading(false); }
    })();
  }, []);

  const handleBlock         = async (id, blocked)  => { try { await blockUser(id);      setUsers(p => p.map(u => u._id===id ? {...u, isBlocked:!blocked}       : u)); } catch {} };
  const handleApproveSeller = async (id, approved) => { try { await approveSeller(id); setUsers(p => p.map(u => u._id===id ? {...u, sellerApproved:!approved} : u)); } catch {} };
  const handleDeleteUser    = async (id)           => { if (!window.confirm(L('Delete this user?','حذف هذا المستخدم؟'))) return; try { await deleteUser(id); setUsers(p => p.filter(u => u._id!==id)); } catch {} };

  // 🔄 دالة تغيير حالة الطلب
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
      // تحديث الإحصائيات بعد التغيير
      setStats(prev => prev ? {
        ...prev,
        pending: orders.filter(x => (x._id === orderId ? newStatus : x.status) === 'pending').length
      } : null);
    } catch (err) {
      alert(L('Failed to update status', 'فشل تغيير حالة الطلب'));
    }
  };

  // 💡 دالة الحصول على اسم العميل الذكية
  const getCustomerName = (o) => {
    if (o.user?.name) return o.user.name;
    if (o.shippingAddress) {
      const nameFromAddress = o.shippingAddress.split(',')[0].trim();
      if (nameFromAddress) return nameFromAddress;
    }
    if (o.user?.email) return o.user.email;
    return 'Guest';
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><Spinner/></div>;

  return (
    <div className="flex bg-gray-50 min-h-screen -mt-[72px]" dir={isRTL?'rtl':'ltr'} style={{ paddingTop:72 }}>

      {sidebarOpen && (
        <Sidebar navItems={NAV_ITEMS} activeTab={tab} onTabChange={setTab} panelLabel="Admin Panel" isRTL={isRTL}/>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-[72px] z-10 bg-white border-b border-gray-200 px-5 py-3 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(p => !p)}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-lightGray transition-colors text-primary flex-shrink-0">
            {sidebarOpen ? <X size={18}/> : <Menu size={18}/>}
          </button>
          <div className="min-w-0">
            <h1 className="text-base font-medium text-primary truncate">{NAV_ITEMS.find(n=>n.key===tab)?.[isRTL?'ar':'en']}</h1>
            <p className="text-xs text-secondary hidden sm:block">
              {new Date().toLocaleDateString(isRTL?'ar-EG':'en-US', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
            </p>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">

          {/* Overview */}
          {tab==='overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                <StatCard icon={Users}       label={L('Total Users',    'إجمالي المستخدمين')} value={stats?.totalUsers}          color="bg-blue-500"/>
                <StatCard icon={ShoppingBag} label={L('Total Orders',   'إجمالي الطلبات')}    value={stats?.totalOrders}         color="bg-purple-500"/>
                <StatCard icon={DollarSign}  label={L('Total Revenue',  'إجمالي الإيرادات')}  value={`$${stats?.totalRevenue}`}  color="bg-green-500"/>
                <StatCard icon={TrendingUp}  label={L('Pending Orders', 'الطلبات المعلقة')}   value={stats?.pending}             color="bg-yellow-500"/>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-sm font-medium text-primary mb-4">{L('Recent Orders','أحدث الطلبات')}</h3>
                  {orders.length===0
                    ? <div className="flex flex-col items-center py-10 text-secondary"><ShoppingBag size={36} className="mb-3 opacity-30"/><p className="text-sm">{L('No orders yet.','لا يوجد طلبات بعد.')}</p></div>
                    : <div className="divide-y divide-gray-100">
                        {orders.slice(0,5).map(o => (
                          <div key={o._id} className="flex items-center justify-between py-3">
                            <div><p className="text-sm font-medium text-primary">#{o._id.slice(-8).toUpperCase()}</p><p className="text-xs text-secondary">{getCustomerName(o)}</p></div>
                            <div className="flex items-center gap-2">
                              <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_COLOR[o.status]||'bg-gray-100 text-gray-600'}`}>{o.status}</span>
                              <span className="text-sm font-medium">${o.total?.toFixed(2)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                  }
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h3 className="text-sm font-medium text-primary mb-4">{L('Users','المستخدمون')}</h3>
                  <div className="divide-y divide-gray-100">
                    {users.slice(0,5).map(u => (
                      <div key={u._id} className="flex items-center gap-3 py-3">
                        <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-medium flex-shrink-0">{u.name?.[0]?.toUpperCase()}</div>
                        <div className="flex-1 min-w-0"><p className="text-sm font-medium text-primary truncate">{u.name}</p><p className="text-xs text-secondary truncate">{u.email}</p></div>
                        <span className="text-xs px-2 py-0.5 bg-lightGray rounded-full capitalize flex-shrink-0">{u.role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Users */}
          {tab==='users' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-100 text-sm text-secondary">{users.length} {L('users','مستخدم')}</div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>{[L('Name','الاسم'),L('Email','البريد'),L('Role','الدور'),L('Status','الحالة'),L('Actions','إجراء')].map(h=>(
                      <th key={h} className="text-start px-4 py-3 text-xs font-medium text-secondary uppercase tracking-wide">{h}</th>
                    ))}</tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {users.map(u => (
                      <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-medium flex-shrink-0">{u.name?.[0]?.toUpperCase()}</div>
                            <span className="font-medium text-primary">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-secondary text-xs">{u.email}</td>
                        <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full bg-lightGray text-xs capitalize">{u.role}</span></td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col gap-1">
                            <span className={`text-xs px-2 py-0.5 rounded-full w-fit ${u.isBlocked?'bg-red-100 text-red-600':'bg-green-100 text-green-600'}`}>
                              {u.isBlocked ? L('Blocked','محظور') : L('Active','نشط')}
                            </span>
                            {u.role==='seller' && (
                              <span className={`text-xs px-2 py-0.5 rounded-full w-fit ${u.sellerApproved?'bg-blue-100 text-blue-600':'bg-yellow-100 text-yellow-600'}`}>
                                {u.sellerApproved ? L('Approved','موافق عليه') : L('Pending','في الانتظار')}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          {u.role!=='admin' && (
                            <div className="flex items-center gap-1 flex-wrap">
                              {u.role==='seller' && (
                                <button onClick={() => handleApproveSeller(u._id, u.sellerApproved)}
                                  className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full transition-colors ${u.sellerApproved?'text-orange-500 hover:bg-orange-50':'text-green-600 hover:bg-green-50'}`}>
                                  {u.sellerApproved ? <><Ban size={11}/>{L('Revoke','إلغاء الموافقة')}</> : <><CheckCircle size={11}/>{L('Approve','موافقة')}</>}
                                </button>
                              )}
                              <button onClick={() => handleBlock(u._id, u.isBlocked)}
                                className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full transition-colors ${u.isBlocked?'text-green-600 hover:bg-green-50':'text-orange-500 hover:bg-orange-50'}`}>
                                {u.isBlocked ? <><CheckCircle size={11}/>{L('Unblock','رفع الحظر')}</> : <><Ban size={11}/>{L('Block','حظر')}</>}
                              </button>
                              <button onClick={() => handleDeleteUser(u._id)}
                                className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full text-red-500 hover:bg-red-50 transition-colors">
                                <Trash2 size={11}/>{L('Delete','حذف')}
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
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
                      ? <tr><td colSpan={6} className="px-4 py-10 text-center text-secondary">{L('No orders yet.','لا يوجد طلبات بعد.')}</td></tr>
                      : orders.map(o => (
                        <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 font-mono text-xs text-secondary">#{o._id.slice(-8).toUpperCase()}</td>
                          
                          {/* 👤 اسم العميل الذكي */}
                          <td className="px-4 py-3 font-medium text-primary">{getCustomerName(o)}</td>
                          
                          <td className="px-4 py-3 font-medium">${o.total?.toFixed(2)}</td>
                          <td className="px-4 py-3 capitalize text-secondary">{o.paymentMethod}</td>
                          
                          {/* 🔘 القائمة المنسدلة لتغيير الحالة */}
                          <td className="px-4 py-3">
                            <select 
                              value={o.status} 
                              onChange={(e) => handleStatusChange(o._id, e.target.value)}
                              className={`text-xs px-2.5 py-1 rounded-full font-medium border focus:outline-none cursor-pointer transition-colors ${STATUS_COLOR[o.status] || 'bg-gray-100 text-gray-600 border-gray-200'}`}
                            >
                              <option value="pending">Pending</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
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

          {tab==='coupons' && <CouponsPanel coupons={coupons} setCoupons={setCoupons} isRTL={isRTL}/>}

        </main>
      </div>
    </div>
  );
}