import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Star } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ProductCard = ({ product }) => {
  // 🌟 تم إضافة favorites و toggleFavorite هنا عشان الكود ميضربش
  const { addToCart, isRTL, favorites, toggleFavorite } = useAppContext();
  const [adding,  setAdding]  = useState(false);
  const [added,   setAdded]   = useState(false);

  // التشيك الديناميكي المرن عشان يقرا من المفضلات الحقيقية المحفوظة
  const isWished = favorites?.some(
    (item) => (item._id || item.id) === (product._id || product.id)
  );

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    await addToCart(product, 1);
    setAdding(false);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWish = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // تشغيل الدالة العالمية اللي هتحفظ في الـ Context والـ LocalStorage
    toggleFavorite(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group cursor-pointer flex flex-col relative"
    >
      <Link to={`/product/${product._id}`}
        className="relative aspect-[3/4] overflow-hidden bg-lightGray rounded-xl mb-4 border border-primary/5">
        
        {/* Hover zoom image */}
        <img
          src={product.images?.[0] || product.imageUrl || `https://images.unsplash.com/photo-1591134608223-67005960e763?q=80&w=400&auto=format&fit=crop`}
          alt={product.name}
          className="object-cover w-full h-full transition-transform duration-[1.2s] ease-[0.16, 1, 0.3, 1] group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Subtle dark tint */}
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"/>

        {/* Muted Wishlist Heart Icon - مربوط بالـ Context مباشرة */}
        <button 
          onClick={handleWish}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-background/80 backdrop-blur-md flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-105 focus:outline-none"
        >
          <Heart size={14} className={isWished ? 'fill-red-500 text-red-500' : 'text-primary'} strokeWidth={1.5}/>
        </button>

        {/* Sleek slide-up Quick Add to Cart button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-[0.16, 1, 0.3, 1]">
          <button 
            onClick={handleAddToCart} 
            disabled={adding}
            className={`w-full py-3 px-4 text-[10px] font-sans font-semibold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 rounded-lg shadow-md focus:outline-none ${
              added 
                ? 'bg-green-600 text-background' 
                : 'bg-primary text-background border border-primary hover:bg-background hover:text-primary'
            }`}
          >
            <ShoppingBag size={12} strokeWidth={1.5} />
            <span>
              {adding 
                ? (isRTL ? 'جاري الإضافة...' : 'ADDING...') 
                : added 
                  ? (isRTL ? 'تمت الإضافة ✓' : 'ADDED ✓') 
                  : (isRTL ? 'أضف للحقيبة' : 'ADD TO BAG')}
            </span>
          </button>
        </div>
      </Link>

      {/* Info labels */}
      <div className="flex flex-col space-y-1.5 px-1 font-sans">
        
        {/* Category & Rating */}
        <div className="flex items-center justify-between text-[10px] tracking-widest uppercase text-secondary font-medium">
          <span>{product.category?.name || (isRTL ? 'مستحضرات' : 'Beauty')}</span>
          {product.averageRating && (
            <div className="flex items-center gap-1">
              <Star size={10} className="fill-gold text-gold" />
              <span className="font-semibold text-primary">{product.averageRating.toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* Product Title */}
        <h3 className="text-base font-serif font-light text-primary line-clamp-1 hover:text-primary/70 transition-colors">
          {product.name}
        </h3>

        {/* Price Label */}
        <p className="text-sm font-semibold text-primary tracking-wide">
          ${product.price?.toFixed(2)}
        </p>

      </div>
    </motion.div>
  );
};

export default ProductCard;