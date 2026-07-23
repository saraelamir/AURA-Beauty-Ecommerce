import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, className = '', variant = 'primary', disabled, ...props }) => {
  const base = 'inline-flex items-center justify-center font-sans font-medium tracking-[0.12em] uppercase transition-all duration-300 px-10 py-4 text-xs disabled:opacity-40 disabled:cursor-not-allowed select-none';
  
  const variants = {
    primary: 'bg-primary text-background border border-primary hover:bg-transparent hover:text-primary luxury-button-shadow',
    outline: 'border border-primary/30 text-primary hover:border-primary hover:bg-primary hover:text-background',
    ghost: 'text-primary hover:bg-lightGray',
    gold: 'bg-gold text-background border border-gold hover:bg-transparent hover:text-gold',
  };

  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      whileHover={{ y: disabled ? 0 : -1 }}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
