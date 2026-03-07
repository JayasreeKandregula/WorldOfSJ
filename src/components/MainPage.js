import React from 'react';
import Navbar from './Navbar';
import './mainpage.css';

const MainPage = () => {
  return (
    <div className="app-container">
      <Navbar />
      <div className="page-content">
        <h1>Welcome to My Site</h1>
        <p>This is some sample content below the nav.</p>
      </div>
    </div>
  );
};

export default MainPage;