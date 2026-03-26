import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ChevronRight, History as HistoryIcon } from 'lucide-react';

const HistoryPanel = ({ history, onSelectHistory }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glassmorphism rounded-3xl p-6 w-full max-w-sm h-[550px] flex flex-col shadow-2xl relative overflow-hidden"
    >
      {/* Background ambient glow */}
      <div className="absolute -z-10 bg-fuchsia-600/10 blur-[80px] w-full h-full top-0 right-0 rounded-full"></div>

      <div className="flex items-center space-x-2 text-white mb-6 pb-4 border-b border-white/10">
        <HistoryIcon className="text-purple-400" size={24} />
        <h2 className="text-xl font-bold tracking-wide">History</h2>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3">
        <AnimatePresence>
          {history.length === 0 ? (
           <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="h-full flex flex-col flex-1 items-center justify-center text-gray-500 text-center"
            >
              <Clock size={40} className="mb-3 opacity-50" />
              <p>No History Yet</p>
              <p className="text-sm mt-1">Calculations will appear here</p>
            </motion.div>
          ) : (
            history.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => onSelectHistory(item.expression)}
                className="group p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-purple-500/30 cursor-pointer transition-all flex flex-col"
              >
                <div className="text-gray-400 text-sm mb-1 truncate group-hover:text-gray-300 transition-colors">
                  {item.expression}
                </div>
                <div className="flex justify-between items-center text-white font-semibold text-lg">
                  <span className="text-green-400">= {item.result}</span>
                  <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 group-hover:text-purple-400 transition-all transform translate-x-[-10px] group-hover:translate-x-0" />
                </div>
              </motion.div>
            )).reverse() // Reverse to show latest first or do `.slice().reverse()` 
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default HistoryPanel;
