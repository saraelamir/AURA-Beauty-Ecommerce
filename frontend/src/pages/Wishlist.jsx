import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { toggleWishlist } from '../utils/api';
import { useAppContext } from '../context/AppContext';
import Button from '../components/Button';

const Wishlist = () => {
  const { addToCart, lang, favorites, toggleFavorite } = useAppContext();

  const handleRemove = async (product) => {
    try {
      await toggleWishlist(product._id);
      toggleFavorite(product);
    } catch (err) {
      console.error("Error removing from wishlist", err);
    }
  };

  return (
    <div className="bg-background min-h-screen pt-32 pb-24 font-sans">
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl">

        {/* Header */}
        <div className="mb-14 border-b border-primary/5 pb-8">
          <p className="text-[10px] tracking-[0.35em] uppercase text-secondary mb-2">
            {lang === 'ar' ? 'قائمة الأمنيات' : 'YOUR SAVED PIECES'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif font-light tracking-tight text-primary uppercase flex items-baseline gap-2">
            <span>{lang === 'ar' ? 'المفضلة' : 'Wishlist'}</span>
            {favorites && favorites.length > 0 && (
              <span className="text-sm font-sans font-normal text-secondary">({favorites.length})</span>
            )}
          </h1>
        </div>

        {!favorites || favorites.length === 0 ? (
          <div className="text-center py-24 flex flex-col items-center">
            <div className="w-14 h-14 rounded-full bg-lightGray flex items-center justify-center mb-6 shadow-sm">
              <Heart size={20} className="text-secondary" strokeWidth={1.5}/>
            </div>
            <p className="text-sm font-light text-secondary mb-2 leading-relaxed">
              {lang === 'ar' ? 'قائمة الأمنيات فارغة حالياً.' : 'Your wishlist is currently empty.'}
            </p>
            <p className="text-xs text-secondary/60 mb-8 font-light">
              {lang === 'ar' ? 'تصفحي المتجر وأضفي المنتجات التي تعجبك.' : 'Browse our collections and save pieces you love.'}
            </p>
            <Link to="/shop"><Button>{lang === 'ar' ? 'استكشفي المتجر' : 'Discover Products'}</Button></Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
            {favorites.map((product, idx) => (
              <motion.div
                key={product._id || product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col"
              >
                {/* Image area */}
                <div className="relative aspect-[3/4] bg-lightGray rounded-xl overflow-hidden border border-primary/5 mb-4">
                  <Link to={`/product/${product._id || product.id}`}>
                    <img
                      src={product.images?.[0] || product.imageUrl || 'https://images.unsplash.com/photo-1591134608223-67005960e763?q=80&w=400&auto=format&fit=crop'}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                    />
                  </Link>

                  <button
                    onClick={() => handleRemove(product)}
                    className="absolute top-3 right-3 w-8 h-8 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-all hover:bg-red-50 focus:outline-none"
                    aria-label="Remove from wishlist"
                  >
                    <X size={12} className="text-primary hover:text-red-500 transition-colors" strokeWidth={2}/>
                  </button>
                </div>

                {/* Info */}
                <div className="space-y-1.5 px-1">
                  <Link to={`/product/${product._id || product.id}`}>
                    <h3 className="text-sm font-serif font-light text-primary line-clamp-1 hover:text-primary/70 transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-xs font-semibold text-primary tracking-wide">${product.price?.toFixed(2)}</p>
                  <button
                    onClick={() => addToCart(product, 1)}
                    className="mt-2 w-full py-2.5 border border-primary/10 rounded-lg text-[10px] font-bold tracking-widest uppercase text-primary hover:bg-primary hover:text-background transition-all flex items-center justify-center gap-1.5 focus:outline-none"
                  >
                    <ShoppingBag size={11} strokeWidth={1.5}/>
                    <span>{lang === 'ar' ? 'أضف للحقيبة' : 'ADD TO BAG'}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;