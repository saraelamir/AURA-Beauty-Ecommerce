import React from 'react';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';

const ConfirmDialog = ({ message, onConfirm, onCancel, isRTL }) => (
  <div className="fixed inset-0 z-[99] bg-black/40 backdrop-blur-sm flex items-center justify-center px-4">
    <motion.div initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }}
      className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm text-center">
      <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Trash2 size={22} className="text-red-500"/>
      </div>
      <p className="text-primary font-medium mb-1">{isRTL ? 'هل أنت متأكد؟' : 'Are you sure?'}</p>
      <p className="text-secondary text-sm mb-5">{message}</p>
      <div className="flex gap-3">
        <button onClick={onCancel}
          className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-primary hover:bg-gray-50 transition-colors">
          {isRTL ? 'إلغاء' : 'Cancel'}
        </button>
        <button onClick={onConfirm}
          className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm hover:bg-red-600 transition-colors">
          {isRTL ? 'حذف' : 'Delete'}
        </button>
      </div>
    </motion.div>
  </div>
);

export default ConfirmDialog;
