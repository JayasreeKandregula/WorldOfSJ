import React, { useEffect, useState } from 'react';
import logo from '../logo.jpg';
import './Home.css';
import { useNavigate } from 'react-router-dom';

function Home() {

  const [password, setPassword] = useState('');
  const [errorText, setErrorText] = useState('');
  const [showButton, setShowButton] = useState(false);
  const [clicked, setClicked] = useState(false);
  const navigate = useNavigate();

  const handleClick = () => {
    // Trigger the animation
    setClicked(true);
    navigate('/menu');
    // Remove class after animation duration (300ms)
    setTimeout(() => setClicked(false), 300);
  };

  const handlePassword = (e) => {
    const input = e.target.value;
    // Allow only digits and max 4 characters
    setPassword(input);
    console.log(input);
    if(input.toString() === '3737'){
      setErrorText('')
      setShowButton(true);
    }
    else if(input.length === 4 ){
      setErrorText('Enter Valid PIN')
    }
    else{
      setShowButton(false);
    }
  };
  return (
    <div className="home">
      <img className="logo" src={logo} alt="logo" />
      <input
        type="number"
        id="login-password"
        value={password}
        onChange={handlePassword}
        maxLength={4}
        className="login-password"
        placeholder="ENTER PIN"
      />
      <p className='login-error-text' id='login-error-text'>{errorText}</p>
      {showButton && <button className={`round-button ${clicked ? 'clicked' : ''}`}
      onClick={handleClick}>
      <span className="arrow">→</span>
      </button>}
    </div>
  );
}

export default Home;
