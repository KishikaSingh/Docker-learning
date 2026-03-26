import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import HistoryPanel from './components/HistoryPanel';
import Footer from './components/Footer';

function App() {
  const [history, setHistory] = useState([]);
  const [expressionFromHistory, setExpressionFromHistory] = useState('');

  const handleAddHistory = (item) => {
    setHistory(prev => [...prev, { ...item, id: Date.now() }]);
  };

  const handleSelectHistory = (expression) => {
    setExpressionFromHistory(expression);
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden font-sans text-white">
      {/* Global Background Effects */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-[#120f1d] via-[#090910] to-[#160d21] pointer-events-none"></div>
      <div className="fixed inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none mix-blend-screen"></div>
      
      <Navbar />
      
      <main className="flex-1 relative z-10">
        <Hero />
        
        {/* Main Application Area */}
        <section id="calculator" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-start justify-center gap-10 lg:gap-16">
            <div className="w-full lg:w-3/5 flex justify-center lg:justify-end">
              <Calculator 
                onAddHistory={handleAddHistory} 
                expressionFromHistory={expressionFromHistory} 
              />
            </div>
            
            <div className="w-full lg:w-2/5 flex justify-center lg:justify-start">
              <HistoryPanel 
                history={history} 
                onSelectHistory={handleSelectHistory} 
              />
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
