import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Quiz from './pages/Quiz';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Wishlist from './pages/Wishlist';
import Orders from './pages/Orders';
import AdminDashboard from './pages/admin/AdminDashboard';
import SellerDashboard from './pages/seller/SellerDashboard';
import { AppProvider } from './context/AppContext';
import { ProtectedRoute, AdminRoute, SellerRoute } from './components/ProtectedRoute';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="shop"        element={<Shop />} />
            <Route path="product/:id" element={<Product />} />
            <Route path="cart"        element={<Cart />} />
            <Route path="quiz"        element={<Quiz />} />
            <Route path="login"       element={<Login />} />

            <Route path="checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
            <Route path="profile"  element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
            <Route path="orders"   element={<ProtectedRoute><Orders /></ProtectedRoute>} />

            <Route path="admin"  element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="seller" element={<SellerRoute><SellerDashboard /></SellerRoute>} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;
