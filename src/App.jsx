import React, { useState } from 'react';
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';
import './App.css'
import Footer from './components/Layout/Footer';

function App() {

  const [isOpen, setIsOpen] = useState(false); // mobile sidebar
  
  return (
    <div className="min-h-screen">
      <div className="transition-all duration-500">
        <div className="md:flex overflow-auto md:overflow-auto">
          <Sidebar isOpen={isOpen} setIsOpen={setIsOpen}
          />
          <div className="flex-1">
            <Header isOpen={isOpen} setIsOpen={setIsOpen} />
            <Footer />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App;
