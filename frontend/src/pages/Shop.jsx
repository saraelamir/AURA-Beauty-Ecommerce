import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, Search, ChevronRight, ChevronLeft, ArrowLeft, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { ProductSkeleton } from '../components/Loader';
import { getProducts } from '../utils/api';
import { useAppContext } from '../context/AppContext';
import Button from '../components/Button';

import bannerImg from '../assets/images (9).jpeg'; 

const Shop = () => {
  const { t, lang, isRTL } = useAppContext();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products,    setProducts]    = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [pagination,  setPagination]  = useState({});
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy,      setSortBy]      = useState('featured');
  
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    search:   searchParams.get('search')   || '',
    minPrice: '', maxPrice: '', page: 1,
  });

  useEffect(() => {
    setFilters((prev) => ({ 
      ...prev, 
      category: searchParams.get('category') || '', 
      search: searchParams.get('search') || '', 
      page: 1 
    }));
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = { page: filters.page, limit: 12, sort: sortBy };
        if (filters.search)   params.search   = filters.search;
        if (filters.minPrice) params.minPrice  = filters.minPrice;
        if (filters.maxPrice) params.maxPrice  = filters.maxPrice;
        if (filters.category) params.category  = filters.category;
        const data = await getProducts(params);
        setProducts(data.data.products || []);
        setPagination(data.data.pagination || {});
      } catch {}
      finally { setLoading(false); }
    };
    fetchProducts();
  }, [filters, sortBy]);

  const handleFilterChange = (key, value) => {
    const updated = { ...filters, [key]: value, page: 1 };
    setFilters(updated);
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value); else params.delete(key);
    setSearchParams(params);
  };

  const clearAll = () => { 
    setFilters({ category: '', search: '', minPrice: '', maxPrice: '', page: 1 }); 
    setSearchParams({}); 
  };

  const categories = [
    { id: '', label: t('shop.all') },
    { id: 'skincare', label: t('home.categories.skincare') },
    { id: 'makeup',   label: t('home.categories.makeup') },
    { id: 'haircare', label: t('home.categories.haircare') },
  ];

  return (
    <div className="bg-background min-h-screen pt-20 pb-24 font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* 🌟 Luxury Editorial Hero Banner */}
        <div className="w-full min-h-[280px] sm:h-[340px] bg-[#f5ebe6] rounded-2xl overflow-hidden mb-12 flex flex-col md:flex-row items-center justify-between">
          
          {/* المحتوى النصي */}
          <div className="w-full md:w-[50%] p-8 sm:p-12 lg:p-16 space-y-5 z-10">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-secondary/80 font-medium mb-1">
                {lang === 'ar' ? 'مجموعة أورا الحصرية' : 'AURA EDITORIAL COLLECTION'}
              </p>
              <h2 className="text-2xl sm:text-4xl font-serif font-light tracking-tight text-primary leading-tight">
                {lang === 'ar' ? 'اكتشفي جمالك، برعاية خاصة لكِ.' : 'Discover beauty, curated for you.'}
              </h2>
            </div>
            
            <p className="text-secondary text-xs font-light leading-relaxed max-w-sm">
              {lang === 'ar' 
                ? 'استكشفي منتجات العناية بالبشرة والمكياج الفاخرة المصنوعة من مكونات نظيفة وفعالة.' 
                : 'Explore premium skincare, makeup & haircare essentials crafted with clean, effective ingredients.'}
            </p>

            {/* تم تعديل المسار هنا إلى /quiz ليطابق App.jsx */}
            <button 
              onClick={() => navigate('/quiz')} 
              className="flex items-center gap-4 bg-black text-white text-[10px] tracking-widest uppercase font-semibold px-6 py-3.5 rounded-lg hover:bg-black/90 transition-all shadow-sm group cursor-pointer"
            >
              <span>{lang === 'ar' ? 'ابدئي اختبار الذكاء الاصطناعي' : 'TAKE AI BEAUTY QUIZ'}</span>
              <svg 
                width="12" 
                height="12" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className={`transform transition-transform ${isRTL ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'} group-hover:-translate-y-0.5`}
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </button>
          </div>
          
          {/* حاوية الصورة */}
          <div className="w-full md:w-[50%] h-48 md:h-full relative overflow-hidden self-stretch hidden md:block">
            <img 
              src={bannerImg} 
              alt="Aura Luxury Editorial Bottles" 
              className="w-full h-full object-cover object-center"
            />
            <div className={`absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r ${isRTL ? 'md:from-transparent md:to-[#f5ebe6]' : 'md:from-[#f5ebe6] md:to-transparent'} from-[#f5ebe6] to-transparent pointer-events-none z-10`} />
          </div>
        </div>

        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center gap-2 text-[11px] tracking-wider text-secondary/80 hover:text-primary transition-colors mb-4 focus:outline-none group"
        >
          {isRTL ? (
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
          ) : (
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          )}
          <span className="font-light">{lang === 'ar' ? 'مواصلة التسوق' : 'Continue Shopping'}</span>
        </button>

        {/* Editorial Page Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-serif font-light tracking-tight text-primary uppercase">
              {t('shop.title')}
            </h1>
          </div>
          <p className="text-secondary max-w-xs text-xs leading-relaxed font-light font-sans md:text-right">
            {lang === 'ar' 
              ? 'منتجات أساسية منتقاة بعناية بتركيبات نظيفة وفعالة.' 
              : 'Curated essentials formulated with clean, effective ingredients.'}
          </p>
        </div>

        {/* Toolbar: Categories, Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-6 mb-6 items-start lg:items-center justify-between border-b border-primary/5 pb-4">
          <div className="flex gap-8 overflow-x-auto pb-1 w-full lg:w-auto scrollbar-none select-none">
            {categories.map((cat) => (
              <button 
                key={cat.id} 
                onClick={() => handleFilterChange('category', cat.id)}
                className={`relative pb-3 text-xs font-bold tracking-[0.18em] uppercase transition-colors whitespace-nowrap focus:outline-none ${
                  filters.category === cat.id ? 'text-primary' : 'text-secondary hover:text-primary'
                }`}
              >
                <span>{cat.label}</span>
                {filters.category === cat.id && (
                  <motion.div 
                    layoutId="activeCategoryBorder"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto justify-end">
            <div className="relative flex-1 sm:flex-none sm:w-64 flex items-center border border-primary/10 rounded-xl bg-lightGray/10 focus-within:border-primary/30 transition-colors px-3.5 py-2">
              <Search size={14} className="text-secondary/60" strokeWidth={1.8} />
              <input 
                type="text" 
                placeholder={t('shop.search')} 
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="bg-transparent border-none text-xs text-primary focus:outline-none focus:ring-0 w-full px-2 font-sans placeholder:text-secondary/40 outline-none" 
              />
              {filters.search && (
                <button onClick={() => handleFilterChange('search', '')} className="text-secondary/60 hover:text-primary">
                  <X size={12} />
                </button>
              )}
            </div>

            <button 
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold tracking-[0.12em] uppercase border border-primary/10 hover:border-primary/30 bg-background transition-colors focus:outline-none select-none"
            >
              <SlidersHorizontal size={13} strokeWidth={1.8} /> 
              <span>{t('shop.filters')}</span>
            </button>
          </div>
        </div>

        {/* Sorting Info Bar */}
        <div className="flex items-center justify-between mb-8 text-xs text-secondary/80 font-light px-1">
          <div>
            {loading ? (
              <span className="opacity-50">...</span>
            ) : (
              <span>{lang === 'ar' ? `عرض ${products.length} منتج` : `Showing ${products.length} products`}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span>{lang === 'ar' ? 'ترتيب حسب:' : 'Sort by:'}</span>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent border-none font-medium text-primary focus:outline-none cursor-pointer pr-4 py-0"
            >
              <option value="featured">{lang === 'ar' ? 'المميز' : 'Featured'}</option>
              <option value="price_low">{lang === 'ar' ? 'السعر: من الأقل' : 'Price: Low to High'}</option>
              <option value="price_high">{lang === 'ar' ? 'السعر: من الأعلى' : 'Price: High to Low'}</option>
              <option value="rating">{lang === 'ar' ? 'الأعلى تقييماً' : 'Top Rated'}</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 min-h-[45vh]">
          {loading 
            ? Array(8).fill(0).map((_, i) => <ProductSkeleton key={i} />)
            : products.length > 0 
              ? products.map((product) => <ProductCard key={product._id} product={product} />)
              : (
                <div className="col-span-full flex flex-col items-center justify-center py-20 text-secondary text-center">
                  <p className="text-sm font-light mb-4 text-primary">{t('shop.noProducts')}</p>
                  <Button variant="outline" onClick={clearAll}>
                    {t('shop.clearFilters')}
                  </Button>
                </div>
              )
          }
        </div>

        {/* Pagination */}
        {pagination.pages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-20 select-none">
            <button 
              disabled={filters.page === 1}
              onClick={() => setFilters((prev) => ({ ...prev, page: Math.max(1, prev.page - 1) }))}
              className="w-9 h-9 border border-primary/10 rounded-full flex items-center justify-center text-primary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary hover:text-background transition-colors"
            >
              <ChevronLeft size={14} />
            </button>
            <div className="flex items-center gap-1.5">
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                <button 
                  key={p} 
                  onClick={() => setFilters((prev) => ({ ...prev, page: p }))}
                  className={`w-8 h-8 rounded-full text-xs font-bold transition-colors ${
                    filters.page === p 
                      ? 'bg-primary text-background' 
                      : 'bg-lightGray/40 text-primary hover:bg-primary/5'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <button 
              disabled={filters.page === pagination.pages}
              onClick={() => setFilters((prev) => ({ ...prev, page: Math.min(pagination.pages, prev.page + 1) }))}
              className="w-9 h-9 border border-primary/10 rounded-full flex items-center justify-center text-primary disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary hover:text-background transition-colors"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        )}

      </div>

      {/* Sidebar Filter Panel */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 0.2 }} 
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[55] bg-primary" 
              onClick={() => setShowFilters(false)} 
            />
            <motion.div
              initial={{ x: isRTL ? '-100%' : '100%' }} 
              animate={{ x: 0 }}
              exit={{ x: isRTL ? '-100%' : '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className={`fixed top-0 ${isRTL ? 'left-0' : 'right-0'} h-full w-80 bg-background z-[60] shadow-2xl flex flex-col p-6`}
            >
              <div className="flex items-center justify-between border-b border-primary/5 pb-4 mb-8">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary">
                  {lang === 'ar' ? 'تصفية المنتجات' : 'FILTER COLLECTION'}
                </span>
                <button onClick={() => setShowFilters(false)} className="text-primary hover:opacity-75 transition-opacity">
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex-grow space-y-8 overflow-y-auto pr-2">
                <div className="space-y-4">
                  <h4 className="text-[10px] tracking-[0.25em] uppercase text-secondary font-bold">
                    {lang === 'ar' ? 'الفئات' : 'CATEGORIES'}
                  </h4>
                  <div className="flex flex-col gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => handleFilterChange('category', cat.id)}
                        className={`text-left text-xs uppercase tracking-wider py-2 font-semibold transition-colors focus:outline-none ${
                          filters.category === cat.id ? 'text-primary pl-2 border-l border-primary' : 'text-secondary hover:text-primary'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] tracking-[0.25em] uppercase text-secondary font-bold">
                    {t('shop.price')}
                  </h4>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 flex items-center border border-primary/10 rounded-lg px-3 py-2 bg-lightGray/20">
                      <span className="text-[10px] text-secondary/60">$</span>
                      <input 
                        type="number" 
                        placeholder="Min" 
                        value={filters.minPrice} 
                        onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                        className="bg-transparent border-none text-xs text-primary focus:outline-none w-full pl-1 outline-none" 
                      />
                    </div>
                    <span className="text-secondary text-xs">–</span>
                    <div className="flex-grow flex items-center border border-primary/10 rounded-lg px-3 py-2 bg-lightGray/20">
                      <span className="text-[10px] text-secondary/60">$</span>
                      <input 
                        type="number" 
                        placeholder="Max" 
                        value={filters.maxPrice} 
                        onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                        className="bg-transparent border-none text-xs text-primary focus:outline-none w-full pl-1 outline-none" 
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-primary/5 pt-6 mt-6 space-y-3">
                <Button className="w-full" onClick={() => setShowFilters(false)}>
                  {lang === 'ar' ? 'تطبيق التصفية' : 'APPLY FILTERS'}
                </Button>
                <button 
                  onClick={() => { clearAll(); setShowFilters(false); }}
                  className="w-full py-3.5 text-center text-[10px] font-sans font-bold tracking-widest uppercase text-secondary hover:text-primary transition-colors focus:outline-none"
                >
                  {t('shop.clearAll')}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Shop;