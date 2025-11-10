import React, { useState } from 'react';
import { View } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Devotionals from './components/Devotionals';
import About from './components/About';
import Contact from './components/Contact';


export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Hero setCurrentView={setCurrentView} />;
      case 'about':
        return <About />;
      case 'devotionals':
        return <Devotionals />;
      case 'contact':
          return <Contact />;
      default:
        return <Hero setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="bg-stone-50 text-stone-800 min-h-screen flex flex-col">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-grow">
        {renderView()}
      </main>
      <Footer setCurrentView={setCurrentView} />
    </div>
  );
}