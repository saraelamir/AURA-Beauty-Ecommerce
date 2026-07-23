import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

const SIDEBAR_W = 220;

const Sidebar = ({ navItems, activeTab, onTabChange, panelLabel, isRTL }) => {
  const L = (en, ar) => isRTL ? ar : en;

  return (
    <motion.aside
      animate={{ width: SIDEBAR_W, opacity: 1 }}
      className="bg-primary text-white flex-shrink-0 flex flex-col sticky top-[72px] h-[calc(100vh-72px)]"
      style={{ width: SIDEBAR_W }}>
      <div className="flex flex-col h-full">
        <div className="px-6 py-6 border-b border-white/10">
          <p className="text-lg font-semibold tracking-widest">AURA.</p>
          <p className="text-xs text-white/50 mt-0.5">{panelLabel}</p>
        </div>
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {navItems.map(({ key, icon: Icon, en, ar }) => (
            <button key={key} onClick={() => onTabChange(key)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                activeTab === key ? 'bg-white text-primary shadow-sm' : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}>
              <Icon size={17} className="flex-shrink-0"/>
              <span className="flex-1 text-start">{L(en, ar)}</span>
              {activeTab === key && <ChevronRight size={13} className={isRTL ? 'rotate-180' : ''}/>}
            </button>
          ))}
        </nav>
        <div className="px-6 py-4 border-t border-white/10">
          <p className="text-xs text-white/40 whitespace-nowrap">&copy; {new Date().getFullYear()} AURA Beauty</p>
        </div>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
