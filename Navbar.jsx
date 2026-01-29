import React from 'react';

const Navbar = ({ onNavigate }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: '#2b1b14', padding: '20px 40px' }}>
      <div className="container">
        <a className="navbar-brand" style={{ fontFamily: "'Pacifico', cursive", cursor: 'pointer' }} onClick={() => onNavigate('home')}>Coffee House</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><a className="nav-link" href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#about">About Us</a></li>
            <li className="nav-item"><a className="nav-link" href="#" onClick={(e) => { e.preventDefault(); onNavigate('order'); }}>Order</a></li>
            <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
