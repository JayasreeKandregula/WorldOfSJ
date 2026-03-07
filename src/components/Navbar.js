import React, {useState, useEffect, useRef} from 'react';
import './navbar.css';
import { Link } from 'react-router-dom';
import logo from '../logo.jpg';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  const toggleMenu = () => setMenuOpen(prev => !prev);

  // Close menu when clicking outside the navbar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  return (
    <nav className="navbar" ref={navRef}>
        <div className="navbar__logo">
        <img className="navbar-logo" width="50" height="50" src={logo} alt="logo" />
        
        <p className="navbar-header-text">World of SJ</p>
      </div>

      <div className={`navbar__links ${menuOpen ? 'open' : ''}`}>
        <Link to='/home'>Home</Link>
        <Link to='/movies'>Movies</Link>
        <Link to='/memories'>Memories</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="navbar__menu-icon" onClick={toggleMenu}>
        <div className="bar"></div>
        <div className="bar"></div>
        <div className="bar"></div>
      </div>
    </nav>

  );
};

export default Navbar;