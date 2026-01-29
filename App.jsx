import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Order from './pages/Order';
import './index.css';

function App() {
  const [page, setPage] = useState('home');

  // Handle simple routing
  const navigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo(0, 0);
  };

  return (
    <div className="App">
      <Navbar onNavigate={navigate} />
      <main>
        {page === 'home' ? <Home onNavigate={navigate} /> : <Order />}
      </main>
      <Footer />
    </div>
  );
}

export default App;
