import axios from 'axios';

const api = axios.create({
  // Empty baseURL lets Vite's proxy forward /api/* → http://localhost:5001
  // This avoids CORS issues and port mismatches in development.
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ─── Auth ────────────────────────────────────────────
export const registerUser   = (data) => api.post('/api/auth/register', data);
export const loginUser      = (data) => api.post('/api/auth/login', data);
export const googleLogin    = (data) => api.post('/api/auth/google', data);
export const logoutUser     = ()     => api.post('/api/auth/logout');
export const getMe          = ()     => api.get('/api/auth/me');

// ─── Products ────────────────────────────────────────
export const getProducts    = (params = {}) => api.get('/api/products', { params });
export const getProductById = (id)          => api.get(`/api/products/${id}`);
export const createProduct  = (data)        => api.post('/api/products', data);
export const updateProduct  = (id, data)    => api.put(`/api/products/${id}`, data);
export const deleteProduct  = (id)          => api.delete(`/api/products/${id}`);

// ─── Cart ─────────────────────────────────────────────
export const getCart           = ()                         => api.get('/api/cart');
export const addToCartAPI      = (productId, quantity = 1) => api.post('/api/cart', { productId, quantity });
export const updateCartAPI     = (productId, quantity)     => api.put('/api/cart', { productId, quantity });
export const removeFromCartAPI = (productId)               => api.delete(`/api/cart/${productId}`);

// ─── Orders ───────────────────────────────────────────
export const createOrder       = (data) => api.post('/api/orders', data);
export const getMyOrders       = ()     => api.get('/api/orders/mine');

// ─── User ─────────────────────────────────────────────
export const getProfile      = ()          => api.get('/api/users/profile');
export const updateProfile   = (data)      => api.put('/api/users/profile', data);
export const toggleWishlist  = (productId) => api.post('/api/users/wishlist', { productId });
export const getOrderHistory = ()          => api.get('/api/users/orders');

// ─── Reviews ──────────────────────────────────────────
export const getProductReviews = (productId) => api.get(`/api/reviews/${productId}`);
export const createReview      = (data)      => api.post('/api/reviews', data);

// ─── Coupons ──────────────────────────────────────────
export const getCoupons    = ()     => api.get('/api/coupons');
export const createCoupon  = (data) => api.post('/api/coupons', data);
export const deleteCoupon  = (id)   => api.delete(`/api/coupons/${id}`);

// ─── AI ───────────────────────────────────────────────
export const getAIRecommendations = (data) => api.post('/api/ai/recommend', data);

// ─── Admin ────────────────────────────────────────────
export const adminGetUsers     = ()              => api.get('/api/admin/users');
export const adminGetOrders    = ()              => api.get('/api/admin/orders');
export const adminGetStats     = ()              => api.get('/api/admin/stats');
export const blockUser         = (id)            => api.patch(`/api/admin/users/${id}/block`);
export const deleteUser        = (id)            => api.patch(`/api/admin/users/${id}/delete`);
export const approveSeller     = (id)            => api.patch(`/api/admin/users/${id}/approve`);
export const updateOrderStatus = (id, status)   => api.patch(`/api/admin/orders/${id}/status`, { status });

// ─── Seller ───────────────────────────────────────────
export const sellerGetDashboard = ()          => api.get('/api/seller/dashboard');
export const sellerGetProducts  = ()          => api.get('/api/seller/products');
export const sellerGetOrders    = ()          => api.get('/api/seller/orders');
export const sellerUpdateOrderStatus = (id, status) => api.patch(`/api/seller/orders/${id}/status`, { status });

// ─── Seller Coupons ─────────────────────────────────────
export const sellerGetCoupons   = ()     => api.get('/api/seller/coupons');
export const sellerCreateCoupon = (data) => api.post('/api/seller/coupons', data);
export const sellerDeleteCoupon = (id)   => api.delete(`/api/seller/coupons/${id}`);

// ─── Categories ───────────────────────────────────────
export const getCategories = () => api.get('/api/categories');

// ─── Default export (for direct api calls) ────────────
export default api;