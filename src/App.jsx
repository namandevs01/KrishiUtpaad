import React, { useState } from 'react';

// Pages
import Home from './pages/Home.jsx';
import Marketplace from './pages/Marketplace.jsx';
import Analytics from './pages/Analytics.jsx';
import Profile from './pages/Profile.jsx';

// Common Components
import Header from './components/common/Header.jsx';
import Footer from './components/common/Footer.jsx';

// Store (simplified without Redux for demo)
import { AppProvider } from './store/AppContext.jsx';

// Styles
import './styles/globals.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'marketplace':
        return <Marketplace />;
      case 'analytics':
        return <Analytics />;
      case 'profile':
        return <Profile />;
      default:
        return <Home />;
    }
  };

  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-50">
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="flex-grow">
          {renderPage()}
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;