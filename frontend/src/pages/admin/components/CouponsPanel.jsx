import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { createCoupon, deleteCoupon } from '../../../utils/api';

// createFn / deleteFn تسمح بإعادة استخدام نفس الـ Panel للأدمن أو للسيلر
// (بيبعتوا نفس الـ shape بتاع createCoupon/deleteCoupon الافتراضيين)
const CouponsPanel = ({ coupons, setCoupons, isRTL, createFn = createCoupon, deleteFn = deleteCoupon }) => {
  const L = (en, ar) => isRTL ? ar : en;
  const [form,    setForm]    = useState({ code:'', discountPercent:'', expiresAt:'' });
  const [loading, setLoading] = useState(false);
  const [msg,     setMsg]     = useState({ type:'', text:'' });

  const handleCreate = async (e) => {
    e.preventDefault(); setMsg({ type:'', text:'' }); setLoading(true);
    try {
      const res = await createFn({ code: form.code.toUpperCase(), discountPercent: Number(form.discountPercent), expiresAt: new Date(form.expiresAt), active: true });
      setCoupons(p => [res.data.coupon, ...p]);
      setForm({ code:'', discountPercent:'', expiresAt:'' });
      setMsg({ type:'success', text: L('Coupon created!','تم إنشاء الكوبون!') });
    } catch (err) {
      setMsg({ type:'error', text: err.response?.data?.message || L('Failed.','فشل.') });
    } finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(L('Delete coupon?','حذف الكوبون؟'))) return;
    try { await deleteFn(id); setCoupons(p => p.filter(c => c._id !== id)); } catch {}
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-sm font-medium text-primary mb-5 flex items-center gap-2"><Plus size={15}/>{L('Create New Coupon','إنشاء كوبون جديد')}</h3>
        {msg.text && <p className={`mb-4 text-sm px-4 py-2 rounded-xl ${msg.type==='success'?'text-green-700 bg-green-50':'text-red-500 bg-red-50'}`}>{msg.text}</p>}
        <form onSubmit={handleCreate} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {[
            { key:'code',            label:L('Code','الكود'),                  placeholder:'SAVE20', upper:true },
            { key:'discountPercent', label:L('Discount %','نسبة الخصم %'),    placeholder:'20',     type:'number' },
            { key:'expiresAt',       label:L('Expiry Date','تاريخ الانتهاء'), type:'date' },
          ].map(f => (
            <div key={f.key}>
              <label className="text-xs text-secondary mb-1 block">{f.label}</label>
              <input required type={f.type||'text'} value={form[f.key]} placeholder={f.placeholder}
                onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                className={`w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary ${f.upper?'uppercase':''}`}/>
            </div>
          ))}
          <div className="flex items-end">
            <button type="submit" disabled={loading}
              className="w-full py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50">
              {loading ? '...' : L('Create','إنشاء')}
            </button>
          </div>
        </form>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-5 py-3 border-b border-gray-100 text-sm text-secondary">{coupons.length} {L('coupons','كوبون')}</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>{[L('Code','الكود'),L('Discount','الخصم'),L('Expires','ينتهي'),L('Status','الحالة'),L('Action','إجراء')].map(h=>(
                <th key={h} className="text-start px-4 py-3 text-xs font-medium text-secondary uppercase tracking-wide">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {coupons.length===0
                ? <tr><td colSpan={5} className="px-4 py-10 text-center text-secondary">{L('No coupons yet.','لا يوجد كوبونات بعد.')}</td></tr>
                : coupons.map(c => {
                    const expired = new Date(c.expiresAt) < new Date();
                    return (
                      <tr key={c._id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 font-mono font-semibold text-primary">{c.code}</td>
                        <td className="px-4 py-3 font-medium text-green-600">{c.discountPercent}% off</td>
                        <td className="px-4 py-3 text-secondary text-xs">{new Date(c.expiresAt).toLocaleDateString()}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2.5 py-0.5 rounded-full ${expired||!c.active?'bg-red-100 text-red-600':'bg-green-100 text-green-600'}`}>
                            {expired ? L('Expired','منتهي') : c.active ? L('Active','نشط') : L('Inactive','غير نشط')}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button onClick={() => handleDelete(c._id)}
                            className="flex items-center gap-1 text-xs px-3 py-1 rounded-full text-red-500 hover:bg-red-50 transition-colors">
                            <Trash2 size={12}/>{L('Delete','حذف')}
                          </button>
                        </td>
                      </tr>
                    );
                  })
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CouponsPanel;