import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAppContext();
  const location = useLocation();
  if (!isLoggedIn) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  return children;
};

export const AdminRoute = ({ children }) => {
  const { isLoggedIn, isAdmin } = useAppContext();
  const location = useLocation();
  if (!isLoggedIn) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (!isAdmin)   return <Navigate to="/" replace />;
  return children;
};

export const SellerRoute = ({ children }) => {
  const { isLoggedIn, isSeller, isAdmin } = useAppContext();
  const location = useLocation();
  if (!isLoggedIn)           return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (!isSeller && !isAdmin) return <Navigate to="/" replace />;
  return children;
};
