import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Minus, Plus, Star, Heart, Shield, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import { useAppContext } from '../context/AppContext';
import { getProductById, getProducts, getProductReviews, createReview, toggleWishlist, getProfile } from '../utils/api';
import { Spinner } from '../components/Loader';
import ProductCard from '../components/ProductCard';

const StarRating = ({ value, onChange, size = 16 }) => (
  <div className="flex gap-1">
    {[1,2,3,4,5].map((s) => (
      <button 
        key={s} 
        type="button" 
        disabled={!onChange}
        onClick={() => onChange && onChange(s)}
        className="focus:outline-none"
      >
        <Star 
          size={size} 
          className={s <= value ? 'text-gold fill-gold' : 'text-primary/10'} 
          strokeWidth={1.5}
        />
      </button>
    ))}
  </div>
);

const Product = () => {
  const { id } = useParams();
  const { addToCart, isLoggedIn, isRTL, lang } = useAppContext();

  const [product,          setProduct]          = useState(null);
  const [loading,          setLoading]          = useState(true);
  const [quantity,         setQuantity]         = useState(1);
  const [suggestedProducts, setSuggestedProducts] = useState([]);
  const [inWishlist,       setInWishlist]       = useState(false);
  const [wishlistLoading,  setWishlistLoading]  = useState(false);
  const [addedMsg,         setAddedMsg]         = useState(false);
  const [activeImage,      setActiveImage]      = useState(0);

  // Reviews state
  const [reviews,        setReviews]        = useState([]);
  const [reviewLoading,  setReviewLoading]  = useState(true);
  const [reviewForm,     setReviewForm]     = useState({ rating: 0, comment: '' });
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewError,    setReviewError]    = useState('');
  const [reviewSuccess,  setReviewSuccess]  = useState(false);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const dataRes = await getProductById(id);
        const p = dataRes.data.product || dataRes.data;
        setProduct(p);
        setActiveImage(0);

        if (p?.category?._id || p?.category) {
          const catId = p.category?._id || p.category;
          const sugg = await getProducts({ category: catId, limit: 5 });
          const filtered = (sugg.data.products || []).filter((x) => x._id !== id).slice(0, 4);
          setSuggestedProducts(filtered);
        }
      } catch {}
      finally { setLoading(false); }
    };
    fetchAll();
    window.scrollTo(0, 0);
  }, [id]);

  // Fetch reviews
  useEffect(() => {
    setReviewLoading(true);
    getProductReviews(id)
      .then((res) => setReviews(res.data.reviews || []))
      .catch(() => {})
      .finally(() => setReviewLoading(false));
  }, [id]);

  // Check wishlist
  useEffect(() => {
    if (!isLoggedIn || !product) return;
    getProfile()
      .then((res) => {
        const wl = res.data.user?.wishlist || [];
        setInWishlist(wl.some((w) => (w._id || w) === id));
      })
      .catch(() => {});
  }, [isLoggedIn, product, id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedMsg(true);
    setTimeout(() => setAddedMsg(false), 2000);
  };

  const handleWishlist = async () => {
    if (!isLoggedIn) return;
    setWishlistLoading(true);
    try {
      await toggleWishlist(id);
      setInWishlist((prev) => !prev);
    } catch {}
    finally { setWishlistLoading(false); }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewForm.rating) { setReviewError(lang === 'ar' ? 'يرجى اختيار التقييم بالنجوم.' : 'Please select a rating.'); return; }
    setReviewSubmitting(true); setReviewError('');
    try {
      await createReview({ productId: id, rating: reviewForm.rating, comment: reviewForm.comment });
      setReviewSuccess(true);
      setReviewForm({ rating: 0, comment: '' });
      setTimeout(() => setReviewSuccess(false), 3000);
      const res = await getProductReviews(id);
      setReviews(res.data.reviews || []);
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Failed to submit review.');
    } finally { setReviewSubmitting(false); }
  };

  if (loading) return <div className="h-[80vh] flex items-center justify-center bg-background"><Spinner /></div>;
  if (!product) return <div className="h-[80vh] flex items-center justify-center bg-background text-primary tracking-widest uppercase text-xs">Product not found.</div>;

  const images = product.images?.length > 0 ? product.images : [product.imageUrl || 'https://images.unsplash.com/photo-1591134608223-67005960e763?q=80&w=800&auto=format&fit=crop'];
  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;

  return (
    <div className="bg-background min-h-screen pt-28 pb-16 font-sans">
      
      {/* 1. BREADCRUMBS */}
      <div className="container mx-auto px-6 lg:px-12 py-6 flex items-center text-[10px] text-secondary tracking-[0.2em] uppercase border-b border-primary/5 mb-10 select-none">
        <Link to="/" className="hover:text-primary transition-colors">{lang === 'ar' ? 'الرئيسية' : 'Home'}</Link>
        <ChevronRight size={10} className="mx-2 text-secondary/40" />
        <Link to={`/shop?category=${product.category?._id || product.category}`} className="hover:text-primary transition-colors">
          {product.category?.name || (lang === 'ar' ? 'المتجر' : 'Shop')}
        </Link>
        <ChevronRight size={10} className="mx-2 text-secondary/40" />
        <span className="text-primary truncate max-w-[200px] font-medium">{product.name}</span>
      </div>

      {/* 2. PRODUCT MAIN INFO DISPLAY */}
      <div className="container mx-auto px-6 lg:px-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: Multi-Image Showcase Gallery */}
          <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-4">
            
            {/* Main Stage Image */}
            <div className="flex-grow aspect-[3/4] bg-lightGray rounded-xl overflow-hidden relative border border-primary/5 select-none">
              <AnimatePresence mode="wait">
                <motion.img 
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  src={images[activeImage]} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Thumbnails array list */}
            {images.length > 1 && (
              <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 w-full md:w-24 shrink-0 select-none">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={`relative aspect-[3/4] w-20 md:w-full bg-lightGray rounded-lg overflow-hidden border transition-all ${
                      activeImage === idx ? 'border-primary shadow-sm scale-[0.98]' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: High-End Details Panel */}
          <div className="lg:col-span-5 flex flex-col pt-2 lg:pt-0">
            
            {/* Category and Stock Badge */}
            <div className="flex items-center justify-between mb-4 text-[10px] tracking-[0.2em] uppercase font-semibold text-secondary">
              <span>{product.category?.name || (isRTL ? 'مستحضرات' : 'Beauty')}</span>
              {product.stockQuantity !== undefined && (
                <div className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${product.stockQuantity > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                  <span className={product.stockQuantity > 0 ? 'text-green-600' : 'text-red-500'}>
                    {product.stockQuantity > 0 
                      ? (isRTL ? `متاح (${product.stockQuantity} متبقي)` : `In Stock (${product.stockQuantity} left)`) 
                      : (isRTL ? 'نفذت الكمية' : 'Out of Stock')}
                  </span>
                </div>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-light font-serif text-primary tracking-tight mb-4 leading-tight">
              {product.name}
            </h1>

            {/* Star ratings summary */}
            {avgRating && (
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-primary/5">
                <StarRating value={Math.round(parseFloat(avgRating))} size={14} />
                <span className="text-xs text-secondary font-medium tracking-wide">
                  {avgRating} / 5.0 ({reviews.length} {lang === 'ar' ? 'تقييمات' : 'reviews'})
                </span>
              </div>
            )}

            {/* Price tag */}
            <p className="text-2xl font-semibold text-primary tracking-wide mb-8">
              ${product.price?.toFixed(2)}
            </p>

            {/* Description */}
            <p className="text-secondary text-sm font-sans font-light leading-relaxed mb-10">
              {product.description}
            </p>

            {/* Quantity Selector + Add to Bag + Wishlist Layout */}
            <div className="space-y-6 mb-12">
              
              <div className="flex items-center gap-4">
                {/* Slim Styled Quantity Control */}
                <div className="flex items-center border border-primary/10 rounded-lg p-1.5 bg-lightGray/30 select-none">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                    className="text-secondary hover:text-primary p-2 focus:outline-none transition-colors"
                  >
                    <Minus size={14} strokeWidth={1.5} />
                  </button>
                  <span className="w-10 text-center text-xs font-semibold font-sans">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)} 
                    className="text-secondary hover:text-primary p-2 focus:outline-none transition-colors"
                  >
                    <Plus size={14} strokeWidth={1.5} />
                  </button>
                </div>

                {/* Heart Wishlist Button */}
                {isLoggedIn && (
                  <button 
                    onClick={handleWishlist} 
                    disabled={wishlistLoading}
                    className="w-11 h-11 border border-primary/10 rounded-lg flex items-center justify-center hover:border-primary/40 hover:bg-lightGray/10 transition-all focus:outline-none"
                    aria-label="Wishlist"
                  >
                    <Heart size={16} className={inWishlist ? 'text-red-500 fill-red-500' : 'text-primary'} strokeWidth={1.5} />
                  </button>
                )}
              </div>

              {/* Add to Bag CTA Button */}
              <Button 
                onClick={handleAddToCart}
                disabled={product.stockQuantity === 0} 
                className="w-full py-4 text-xs font-semibold tracking-widest uppercase"
              >
                {addedMsg 
                  ? (isRTL ? 'تمت الإضافة للحقيبة ✓' : 'ADDED TO BAG ✓') 
                  : (isRTL ? `أضف للحقيبة — $${(product.price * quantity).toFixed(2)}` : `ADD TO BAG — $${(product.price * quantity).toFixed(2)}`)}
              </Button>
            </div>

            {/* Accordion Attributes Details */}
            <div className="border-t border-primary/5 pt-8 space-y-6">
              
              {/* Ingredients Details */}
              {product.ingredients?.length > 0 && (
                <div className="space-y-2.5">
                  <h3 className="text-[10px] tracking-[0.25em] uppercase text-secondary font-bold flex items-center gap-1.5">
                    <Sparkles size={11} className="text-secondary/70" />
                    <span>{lang === 'ar' ? 'المكونات الأساسية' : 'KEY INGREDIENTS'}</span>
                  </h3>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {product.ingredients.map((ing) => (
                      <span 
                        key={ing} 
                        className="text-[10px] font-sans font-medium bg-lightGray text-primary px-3 py-1.5 rounded-md border border-primary/5"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags details */}
              {product.tags?.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-[10px] tracking-[0.25em] uppercase text-secondary font-bold">
                    {lang === 'ar' ? 'العلامات' : 'TAGS'}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {product.tags.map((tag) => (
                      <span key={tag} className="text-[10px] text-secondary font-semibold bg-softPink/40 border border-primary/5 px-2.5 py-1 rounded-md capitalize">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Certifications row */}
              <div className="flex items-center gap-6 pt-4 text-[10px] tracking-[0.15em] uppercase text-secondary font-semibold border-t border-primary/5">
                <div className="flex items-center gap-1.5">
                  <Shield size={13} className="text-secondary/70" strokeWidth={1.5} />
                  <span>{lang === 'ar' ? 'آمن طبياً' : 'Dermatologically Safe'}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={13} className="text-secondary/70" strokeWidth={1.5} />
                  <span>{lang === 'ar' ? 'خالي من القسوة' : '100% Cruelty Free'}</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* 3. REVIEWS SECTION */}
      <section className="bg-lightGray/30 py-28 border-t border-b border-primary/5 px-6">
        <div className="container mx-auto max-w-4xl">
          
          <div className="text-center mb-16">
            <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-3">
              {lang === 'ar' ? 'تجارب عملائنا' : 'Client Feedback'}
            </p>
            <h2 className="text-3xl font-light font-serif tracking-tight text-primary">
              {lang === 'ar' ? 'التقييمات والمراجعات' : 'Customer Reviews'}
              {reviews.length > 0 && <span className="text-secondary text-sm ml-2">({reviews.length})</span>}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            
            {/* Write a review column */}
            <div className="md:col-span-5 bg-background border border-primary/5 rounded-2xl p-6 shadow-sm">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-6">
                {lang === 'ar' ? 'اكتب تقييمك' : 'WRITE A REVIEW'}
              </h3>
              
              {isLoggedIn ? (
                <form onSubmit={handleReviewSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[10px] tracking-wider uppercase text-secondary font-bold mb-2">
                      {lang === 'ar' ? 'تقييمك بالنجوم' : 'YOUR RATING'}
                    </label>
                    <StarRating 
                      value={reviewForm.rating} 
                      onChange={(r) => setReviewForm((p) => ({ ...p, rating: r }))} 
                      size={20}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] tracking-wider uppercase text-secondary font-bold mb-2">
                      {lang === 'ar' ? 'ملاحظاتك' : 'YOUR COMMENT'}
                    </label>
                    <textarea 
                      value={reviewForm.comment} 
                      onChange={(e) => setReviewForm((p) => ({ ...p, comment: e.target.value }))}
                      placeholder={lang === 'ar' ? 'شاركنا تجربتك الصادقة مع المستحضر...' : 'Share your experience with AURA...'}
                      rows={4}
                      className="w-full bg-lightGray/50 border border-primary/5 rounded-lg px-4 py-3 text-xs text-primary font-sans focus:outline-none focus:border-primary/20 resize-none placeholder:text-secondary/50" 
                    />
                  </div>

                  {reviewSuccess && (
                    <div className="flex items-center gap-2 text-green-600 text-xs font-semibold bg-green-50 p-3 rounded-lg">
                      <CheckCircle2 size={14} />
                      <span>{lang === 'ar' ? 'تم تقديم تقييمك بنجاح ✓' : 'Review submitted successfully ✓'}</span>
                    </div>
                  )}

                  {reviewError && (
                    <div className="flex items-center gap-2 text-red-500 text-xs font-semibold bg-red-50 p-3 rounded-lg">
                      <AlertCircle size={14} />
                      <span>{reviewError}</span>
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    disabled={reviewSubmitting} 
                    className="w-full py-3.5 text-[10px] tracking-[0.2em] font-semibold"
                  >
                    {reviewSubmitting ? (lang === 'ar' ? 'جاري التقديم...' : 'SUBMITTING...') : (lang === 'ar' ? 'تقديم التقييم' : 'SUBMIT REVIEW')}
                  </Button>
                </form>
              ) : (
                <p className="text-xs text-secondary leading-relaxed font-sans font-light">
                  {lang === 'ar' ? (
                    <>يرجى <Link to="/login" className="text-primary underline font-bold">تسجيل الدخول</Link> لتتمكن من إضافة تقييمك.</>
                  ) : (
                    <>Please <Link to="/login" className="text-primary underline font-bold">sign in</Link> to share your review.</>
                  )}
                </p>
              )}
            </div>

            {/* Reviews list stack column */}
            <div className="md:col-span-7 space-y-4">
              {reviewLoading ? (
                <div className="flex justify-center py-10"><Spinner /></div>
              ) : reviews.length === 0 ? (
                <div className="text-center py-12 bg-background border border-primary/5 rounded-2xl flex flex-col items-center">
                  <span className="text-xs text-secondary/60 mb-2">✦</span>
                  <p className="text-xs text-secondary tracking-widest uppercase font-medium">
                    {lang === 'ar' ? 'لا توجد تقييمات بعد' : 'No reviews yet'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                  {reviews.map((review) => (
                    <motion.div 
                      key={review._id} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-background border border-primary/5 rounded-xl p-5 shadow-sm space-y-3 font-sans"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary text-background flex items-center justify-center text-xs font-semibold select-none">
                            {review.user?.name?.[0]?.toUpperCase() || 'U'}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-primary">{review.user?.name || 'Anonymous'}</p>
                            <p className="text-[9px] text-secondary tracking-wider font-light mt-0.5">
                              {new Date(review.createdAt || Date.now()).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                            </p>
                          </div>
                        </div>
                        <StarRating value={review.rating} size={11} />
                      </div>
                      {review.comment && (
                        <p className="text-xs text-secondary leading-relaxed pl-11">
                          {review.comment}
                        </p>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPLETE ROUTINE (SUGGESTED PRODUCTS) */}
      {suggestedProducts.length > 0 && (
        <section className="py-28 px-6 lg:px-12 bg-background">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <p className="text-[10px] tracking-[0.3em] uppercase text-secondary mb-3">
                {lang === 'ar' ? 'مجموعة متكاملة ومترابطة' : 'Complete Your Routine'}
              </p>
              <h2 className="text-3xl font-light font-serif tracking-tight text-primary">
                {lang === 'ar' ? 'الروتين المقترح' : 'Suggested Additions'}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {suggestedProducts.map((prod) => <ProductCard key={prod._id} product={prod} />)}
            </div>
          </div>
        </section>
      )}

      {/* 5. STICKY MOBILE ADD-TO-BAG BAR */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-md border-t border-primary/5 p-4 z-40 flex items-center justify-between gap-4">
        <div>
          <p className="text-[9px] text-secondary tracking-widest uppercase font-semibold">{product.name}</p>
          <p className="text-sm font-bold text-primary mt-0.5">${(product.price * quantity).toFixed(2)}</p>
        </div>
        <div className="flex items-center gap-3">
          {isLoggedIn && (
            <button 
              onClick={handleWishlist} 
              disabled={wishlistLoading}
              className="w-10 h-10 border border-primary/10 rounded-lg flex items-center justify-center bg-background text-primary focus:outline-none"
            >
              <Heart size={14} className={inWishlist ? 'text-red-500 fill-red-500' : 'text-primary'} strokeWidth={1.5} />
            </button>
          )}
          <button
            onClick={handleAddToCart}
            disabled={product.stockQuantity === 0}
            className="bg-primary text-background text-xs font-semibold tracking-widest uppercase px-6 py-3 rounded-lg focus:outline-none"
          >
            {addedMsg ? '✓' : (lang === 'ar' ? 'أضف' : 'ADD')}
          </button>
        </div>
      </div>

    </div>
  );
};

export default Product;
