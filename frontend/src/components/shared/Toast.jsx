import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';

const Toast = ({ message, type, onClose }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 40 }}
    className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-5 py-3 rounded-2xl shadow-lg text-white text-sm font-medium ${
      type === 'success' ? 'bg-green-500' : 'bg-red-500'
    }`}>
    {type === 'success' ? <CheckCircle size={18}/> : <AlertTriangle size={18}/>}
    {message}
    <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100"><X size={14}/></button>
  </motion.div>
);

export default Toast;
