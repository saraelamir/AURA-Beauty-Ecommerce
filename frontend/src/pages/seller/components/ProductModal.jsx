import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Upload } from 'lucide-react';
import { createProduct, updateProduct, getCategories } from '../../../utils/api';
import { uploadImage } from '../../../utils/uploadImage';
import ChipSelect, { AI_OPTIONS } from './ChipSelect';

const emptyForm = {
  name:'', description:'', price:'', stockQuantity:'', category:'',
  tags:[], skinTypes:[], hairTypes:[], concerns:[], ingredients:[],
};

const ProductModal = ({ product, onClose, onSave, onError, isRTL }) => {
  const L = (en, ar) => isRTL ? ar : en;
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(product ? {
    name:          product.name || '',
    description:   product.description || '',
    price:         product.price || '',
    stockQuantity: product.stockQuantity || '',
    category:      product.category?._id || product.category || '',
    tags:          product.tags || [],
    skinTypes:     product.skinTypes || [],
    hairTypes:     product.hairTypes || [],
    concerns:      product.concerns || [],
    ingredients:   product.ingredients || [],
  } : { ...emptyForm });

  const [categories,     setCategories]     = useState([]);
  const [images,         setImages]         = useState(product?.images || []);
  const [uploading,      setUploading]      = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');
  const [loading,        setLoading]        = useState(false);
  const [error,          setError]          = useState('');

  useEffect(() => {
    getCategories().then(res => setCategories(res.data.categories || [])).catch(() => {});
  }, []);

  const set      = (k) => (e)  => setForm(p => ({ ...p, [k]: e.target.value }));
  const setChips = (k) => (val) => setForm(p => ({ ...p, [k]: val }));

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    setUploadProgress(L(`Uploading ${files.length} image(s)...`, `جاري رفع ${files.length} صورة...`));
    try {
      const urls = await Promise.all(files.map(f => uploadImage(f)));
      setImages(prev => [...prev, ...urls]);
      setUploadProgress(L('Upload complete!', 'تم الرفع!'));
      setTimeout(() => setUploadProgress(''), 2000);
    } catch {
      setUploadProgress(L('Upload failed. Try again.', 'فشل الرفع. حاول مرة أخرى.'));
    } finally { setUploading(false); e.target.value = ''; }
  };

  const removeImage = (idx) => setImages(prev => prev.filter((_, i) => i !== idx));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (images.length === 0) { setError(L('Please add at least one image.', 'يرجى إضافة صورة واحدة على الأقل.')); return; }
    setLoading(true); setError('');
    try {
      const payload = {
        name: form.name, description: form.description,
        price: Number(form.price), stockQuantity: Number(form.stockQuantity),
        category: form.category, images,
        tags: form.tags, skinTypes: form.skinTypes,
        hairTypes: form.hairTypes, concerns: form.concerns,
        ingredients: form.ingredients, isActive: true,
      };
      if (product) {
        const res = await updateProduct(product._id, payload);
        onSave(res.data.product, 'update');
      } else {
        const res = await createProduct(payload);
        onSave(res.data.product, 'create');
      }
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || L('Failed to save.', 'فشل الحفظ.');
      setError(msg); onError(msg);
    } finally { setLoading(false); }
  };

  const isHaircare = form.tags.includes('haircare');
  const isSkincare = form.tags.includes('skincare');

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center px-4 py-8">
      <motion.div initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-8 py-5 border-b border-gray-100 sticky top-0 bg-white z-10">
          <h2 className="text-lg font-medium text-primary">
            {product ? L('Edit Product','تعديل المنتج') : L('Add New Product','إضافة منتج جديد')}
          </h2>
          <button onClick={onClose} className="text-secondary hover:text-primary"><X size={20}/></button>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-6 space-y-6">
          {error && <p className="text-sm text-red-500 bg-red-50 px-4 py-3 rounded-xl">{error}</p>}

          {/* Images */}
          <div>
            <label className="text-sm font-medium text-primary mb-3 block">{L('Product Images','صور المنتج')}</label>
            {images.length > 0 && (
              <div className="flex flex-wrap gap-3 mb-4">
                {images.map((url, idx) => (
                  <div key={idx} className="relative w-20 h-24 rounded-xl overflow-hidden border border-gray-200 group">
                    <img src={url} alt={`img-${idx}`} className="w-full h-full object-cover"/>
                    <button type="button" onClick={() => removeImage(idx)}
                      className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <X size={10}/>
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div onClick={() => !uploading && fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors ${
                uploading ? 'border-gray-200 bg-gray-50' : 'border-gray-300 hover:border-primary hover:bg-lightGray/50'
              }`}>
              <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleFileChange}/>
              {uploading ? (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"/>
                  <p className="text-sm text-secondary">{uploadProgress}</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Upload size={28} className="text-secondary"/>
                  <p className="text-sm font-medium text-primary">{L('Click to upload images','اضغط لرفع الصور')}</p>
                  <p className="text-xs text-secondary">{L('PNG, JPG, WEBP up to 10MB each','PNG، JPG، WEBP حتى 10MB لكل صورة')}</p>
                  {uploadProgress && <p className="text-xs text-green-600 font-medium">{uploadProgress}</p>}
                </div>
              )}
            </div>
          </div>

          {/* Basic Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-xs text-secondary mb-1 block">{L('Product Name','اسم المنتج')} *</label>
              <input type="text" value={form.name} onChange={set('name')} required
                className="w-full bg-lightGray border-none rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"/>
            </div>
            <div className="col-span-2">
              <label className="text-xs text-secondary mb-1 block">{L('Description','الوصف')} *</label>
              <textarea value={form.description} onChange={set('description')} required rows={3}
                className="w-full bg-lightGray border-none rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"/>
            </div>
            <div className="col-span-1">
              <label className="text-xs text-secondary mb-1 block">{L('Price ($)','السعر ($)')} *</label>
              <input type="number" value={form.price} onChange={set('price')} required min="0"
                className="w-full bg-lightGray border-none rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"/>
            </div>
            <div className="col-span-1">
              <label className="text-xs text-secondary mb-1 block">{L('Stock','المخزون')} *</label>
              <input type="number" value={form.stockQuantity} onChange={set('stockQuantity')} required min="0"
                className="w-full bg-lightGray border-none rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary"/>
            </div>
            <div className="col-span-2">
              <label className="text-xs text-secondary mb-1 block">{L('Category','الفئة')} *</label>
              <select value={form.category} onChange={set('category')} required
                className="w-full bg-lightGray border-none rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary appearance-none">
                <option value="">{L('Select a category...','اختر فئة...')}</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
              </select>
            </div>
          </div>

          {/* AI Section */}
          <div className="border-t border-gray-100 pt-5">
            <p className="text-sm font-medium text-primary mb-1">{L('AI Recommendation Settings','إعدادات توصيات الذكاء الاصطناعي')}</p>
            <p className="text-xs text-secondary mb-4">{L('Help the AI suggest this product to the right users after their quiz.','ساعد الذكاء الاصطناعي على اقتراح هذا المنتج للمستخدمين المناسبين بعد الكويز.')}</p>
            <div className="grid grid-cols-2 gap-4">
              <ChipSelect label={L('Product Type','نوع المنتج')} hint={L('required for AI','مطلوب للذكاء الاصطناعي')} options={AI_OPTIONS.tags} selected={form.tags} onChange={setChips('tags')} isRTL={isRTL}/>
              {isSkincare && <ChipSelect label={L('Suitable Skin Types','أنواع البشرة المناسبة')} options={AI_OPTIONS.skinTypes} selected={form.skinTypes} onChange={setChips('skinTypes')} isRTL={isRTL}/>}
              {isHaircare && <ChipSelect label={L('Suitable Hair Types','أنواع الشعر المناسبة')} options={AI_OPTIONS.hairTypes} selected={form.hairTypes} onChange={setChips('hairTypes')} isRTL={isRTL}/>}
              {(isSkincare || isHaircare) && <ChipSelect label={L('Targets These Concerns','يعالج هذه المشكلات')} options={AI_OPTIONS.concerns} selected={form.concerns} onChange={setChips('concerns')} isRTL={isRTL}/>}
              <ChipSelect label={L('Key Ingredients','المكونات الرئيسية')} options={AI_OPTIONS.ingredients} selected={form.ingredients} onChange={setChips('ingredients')} isRTL={isRTL}/>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 py-3 border border-gray-200 text-primary rounded-xl text-sm font-medium hover:bg-lightGray transition-colors">
              {L('Cancel','إلغاء')}
            </button>
            <button type="submit" disabled={loading || uploading}
              className="flex-1 py-3 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50">
              {loading ? L('Saving...','جاري الحفظ...') : product ? L('Save Changes','حفظ التغييرات') : L('Add Product','إضافة المنتج')}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ProductModal;
