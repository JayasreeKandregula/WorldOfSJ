import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import MainPage from './components/MainPage';
import Movies from './components/Movies';
function App() {
  return (
    <div className="App">
      <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<MainPage />} />
        <Route path="/movies" element={<Movies />} />
        
      </Routes>
    </Router>
    </div>
  );
}

export default App;
