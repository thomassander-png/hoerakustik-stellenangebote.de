import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Impressum from './pages/Impressum';
import CareerChat from './components/CareerChat';

const App: React.FC = () => {
  const [route, setRoute] = useState<string>('');

  useEffect(() => {
    // Basic hash router implementation
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      setRoute(hash);
      window.scrollTo(0, 0);
    };

    // Set initial route
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderPage = () => {
    switch (route) {
      case '/impressum':
        return <Impressum />;
      case '/':
      case '':
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <div className="flex-grow">
        {renderPage()}
      </div>
      <Footer />
      <CareerChat />
    </div>
  );
};

export default App;