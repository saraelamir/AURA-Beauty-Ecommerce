import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-nude selection:text-primary">
      <Navbar />
      <main className="flex-grow flex flex-col mt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
