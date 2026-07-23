import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  getCart, addToCartAPI, updateCartAPI, removeFromCartAPI, logoutUser
} from '../utils/api';
import { getT } from '../i18n';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // ─── Language ─────────────────────────────────────
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en');
  const t = getT(lang);
  const isRTL = lang === 'ar';

  const switchLang = (l) => {
    setLang(l);
    localStorage.setItem('lang', l);
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = l;
  };

  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRTL]);

  // ─── Auth ─────────────────────────────────────────
  const [user,  setUser]  = useState(() => { try { return JSON.parse(localStorage.getItem('user')) || null; } catch { return null; } });
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);

  const login = (tokenVal, userData) => {
    localStorage.setItem('token', tokenVal);
    localStorage.setItem('user', JSON.stringify(userData));
    setToken(tokenVal);
    setUser(userData);
  };

  const logout = async () => {
    try { await logoutUser(); } catch (_) {}
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setCart([]);
  };

  const isLoggedIn = !!token;
  const isAdmin    = user?.role === 'admin';
  const isSeller   = user?.role === 'seller';

  // ─── Cart ─────────────────────────────────────────
  const [cart,        setCart]        = useState([]);
  const [cartLoading, setCartLoading] = useState(false);

  const cartTotal = cart.reduce((t, i) => t + i.price * i.quantity, 0);
  const cartCount = cart.reduce((t, i) => t + i.quantity, 0);

  const mapCartItems = (backendCart) => {
    if (!backendCart?.items) return [];
    return backendCart.items.map((item) => ({
      _id:      item.product?._id || item.product,
      name:     item.product?.name || '',
      price:    item.price,
      images:   item.product?.images || [],
      category: item.product?.category,
      quantity: item.quantity,
    }));
  };

  const fetchCart = useCallback(async () => {
    if (!isLoggedIn) return;
    try {
      setCartLoading(true);
      const res = await getCart();
      setCart(mapCartItems(res.data.cart));
    } catch (_) {}
    finally { setCartLoading(false); }
  }, [isLoggedIn]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addToCart = async (product, quantity = 1) => {
    if (isLoggedIn) {
      try { const res = await addToCartAPI(product._id, quantity); setCart(mapCartItems(res.data.cart)); } catch (_) {}
    } else {
      setCart((prev) => {
        const ex = prev.find((i) => i._id === product._id);
        if (ex) return prev.map((i) => i._id === product._id ? { ...i, quantity: i.quantity + quantity } : i);
        return [...prev, { ...product, quantity }];
      });
    }
  };

  const removeFromCart = async (productId) => {
    if (isLoggedIn) {
      try { const res = await removeFromCartAPI(productId); setCart(mapCartItems(res.data.cart)); } catch (_) {}
    } else {
      setCart((prev) => prev.filter((i) => i._id !== productId));
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity <= 0) { removeFromCart(productId); return; }
    if (isLoggedIn) {
      try { const res = await updateCartAPI(productId, quantity); setCart(mapCartItems(res.data.cart)); } catch (_) {}
    } else {
      setCart((prev) => prev.map((i) => i._id === productId ? { ...i, quantity } : i));
    }
  };

  const clearCart = () => setCart([]);

  // ─── Favorites (المفضلات المفقودة تم إعادتها هنا) ───────────────────
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('aura_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('aura_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (product) => {
    setFavorites((prev) => {
      // بنعمل تشيك بالـ _id بناءً على الاستركتشر الجديد بتاع الـ API عندك
      const isExist = prev.some((item) => item._id === product._id);
      if (isExist) {
        return prev.filter((item) => item._id !== product._id);
      } else {
        return [...prev, product];
      }
    });
  };

  return (
    <AppContext.Provider value={{
      lang, t, isRTL, switchLang,
      user, token, isLoggedIn, isAdmin, isSeller, login, logout, setUser,
      cart, cartTotal, cartCount, cartLoading,
      addToCart, removeFromCart, updateQuantity, clearCart, fetchCart,
      favorites, toggleFavorite, // ممررين هنا عشان يشتغلوا في أي صفحة
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);