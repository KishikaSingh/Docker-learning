import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Delete, Loader2, Copy, Check } from 'lucide-react';

const BUTTONS = [
  'C', '(', ')', '/',
  '7', '8', '9', '*',
  '4', '5', '6', '-',
  '1', '2', '3', '+',
  '0', '.', '=', 'DEL'
];

const Calculator = ({ onAddHistory, expressionFromHistory }) => {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (expressionFromHistory) {
      setExpression(expressionFromHistory);
      setResult(null);
      setError(null);
    }
  }, [expressionFromHistory]);

  const handleCalculate = async (exprToCalc) => {
    if (!exprToCalc) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const apiUrl = import.meta.env.DEV ? 'http://localhost:5000/calculate' : '/calculate';
      const res = await axios.post(apiUrl, { expression: exprToCalc });
      
      const calculatedResult = res.data.result;
      setResult(calculatedResult);
      onAddHistory({ expression: exprToCalc, result: calculatedResult });
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid expression');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (key) => {
    if (key === 'C') {
      setExpression('');
      setResult(null);
      setError(null);
    } else if (key === '=') {
      handleCalculate(expression);
    } else if (key === 'DEL') {
      setExpression((prev) => prev.slice(0, -1));
    } else {
      setExpression((prev) => prev + key);
      // Auto-focus input for physical keyboard seamlessness could be handled here
    }
  };

  const handleCopy = () => {
    if (result !== null) {
      navigator.clipboard.writeText(result.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key;
      // Prevent input if user is typing in some hypothetical text field
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;

      if (['0','1','2','3','4','5','6','7','8','9','/','*','-','+','.','(',')'].includes(key)) {
        e.preventDefault();
        handleKeyPress(key);
      } else if (key === 'Enter' || key === '=') {
        e.preventDefault();
        handleCalculate(expression);
      } else if (key === 'Backspace') {
        e.preventDefault();
        handleKeyPress('DEL');
      } else if (key === 'Escape' || key === 'Delete' || key.toLowerCase() === 'c') {
        e.preventDefault();
        handleKeyPress('C');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expression, loading]);

  const isOperator = (char) => ['/', '*', '-', '+', '='].includes(char);
  const isAction = (char) => ['C', 'DEL', '(', ')'].includes(char);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glassmorphism rounded-3xl p-6 md:p-8 w-full max-w-md mx-auto shadow-2xl relative"
    >
      {/* Background glow specific to calculator */}
      <div className="absolute -z-10 bg-purple-600/20 blur-[80px] w-full h-full top-0 left-0 rounded-full animate-pulse"></div>

      {/* Screen */}
      <div className="bg-gray-900/80 rounded-2xl p-6 mb-6 h-36 flex flex-col items-end justify-between border border-white/5 relative overflow-hidden">
        
        {/* Copy Button */}
        <AnimatePresence>
          {result !== null && (
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCopy}
              className="absolute top-4 left-4 text-gray-400 hover:text-white transition-colors"
            >
              {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
            </motion.button>
          )}
        </AnimatePresence>

        <div className="w-full text-right text-gray-400 text-lg sm:text-xl truncate tracking-widest min-h-[28px]">
          {expression || '0'}
        </div>
        
        <div className="w-full text-right">
          {loading ? (
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="inline-block"
            >
              <Loader2 className="text-purple-400" size={32} />
            </motion.div>
          ) : error ? (
            <motion.div 
              initial={{ x: [-10, 10, -10, 10, 0] }} 
              transition={{ duration: 0.4 }}
              className="text-red-400 text-2xl font-semibold truncate"
            >
              {error}
            </motion.div>
          ) : (
            <motion.div 
              key={result}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-white text-4xl sm:text-5xl font-bold truncate text-green-400"
            >
              {result !== null ? `= ${result}` : ''}
            </motion.div>
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 gap-3 sm:gap-4">
        {BUTTONS.map((btn, index) => {
          const operator = isOperator(btn);
          const action = isAction(btn);
          
          return (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleKeyPress(btn)}
              className={`
                h-14 sm:h-16 rounded-2xl flex items-center justify-center text-xl sm:text-2xl font-semibold transition-all duration-200
                ${btn === '=' 
                  ? 'bg-gradient-to-br from-purple-500 to-fuchsia-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.5)] hover:shadow-[0_0_25px_rgba(168,85,247,0.7)]' 
                  : operator
                    ? 'bg-purple-900/40 text-purple-300 hover:bg-purple-800/60 border border-purple-500/20'
                    : action
                      ? 'bg-gray-800/60 text-pink-400 hover:bg-gray-700/80 border border-white/5'
                      : 'bg-white/5 text-gray-200 hover:bg-white/10 hover:text-white border border-white/5'
                }
              `}
            >
              {btn === 'DEL' ? <Delete size={24} /> : btn}
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  );
};

export default Calculator;
