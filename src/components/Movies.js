import React, { useState } from 'react';
import './movies.css';
import Navbar from './Navbar';

const MovieCard = ({ name, image, rating, review, date }) => {
  const [flipped, setFlipped] = useState(false);
  const stars = Array(5).fill(0).map((_, i) => i < rating);

  return (
    <div
      className={`movie-card ${flipped ? 'flipped' : ''}`}
      onClick={() => setFlipped(!flipped)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if(e.key === 'Enter') setFlipped(!flipped)}}
    >
      <div className="movie-card__front">
        <img src={image} alt={name} className="movie-card__image" />
        <div className="movie-card__content">
          <h2 className="movie-card__title">{name}</h2>
          <div className="movie-card__rating">
            {stars.map((filled, idx) => (
              <span key={idx} className={filled ? 'star filled' : 'star'}>
                ★
              </span>
            ))}
          </div>
          <p className="movie-card__date">{new Date(date).toLocaleDateString()}</p>
          <p className="movie-card__hint">Click to flip and see review</p>
        </div>
      </div>

      <div className="movie-card__back">
        <div className="movie-card__content">
          <h3>Review</h3>
          <p>{review}</p>
          <p className="movie-card__hint">Click to flip back</p>
        </div>
      </div>
    </div>
  );
};

const movies = [
  {
    name: "Inception",
    rating: 4,
    image: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_SY679_.jpg",
    review: "Mind-bending thriller with stunning visuals and story.",
    date: "2010-07-16",
  },
  {
    name: "Interstellar",
    rating: 5,
    image: "https://m.media-amazon.com/images/I/81kDw7DbJ1L._AC_SY679_.jpg",
    review: "A visually spectacular space adventure exploring love and time.",
    date: "2014-11-07",
  },
  {
    name: "The Dark Knight",
    rating: 5,
    image: "https://m.media-amazon.com/images/I/51EbJjlG0eL._AC_.jpg",
    review: "An iconic superhero film with a legendary performance by Heath Ledger.",
    date: "2008-07-18",
  },
  {
    name: "Parasite",
    rating: 5,
    image: "https://m.media-amazon.com/images/I/71c05lTE03L._AC_SY679_.jpg",
    review: "Thrilling social commentary wrapped in genre-blending storytelling.",
    date: "2019-05-30",
  },
];

const MovieGrid = () => {
  return (
    <div style={gridStyle}>
      {movies.map((movie, idx) => (
        <MovieCard
          key={idx}
          name={movie.name}
          rating={movie.rating}
          image={movie.image}
          review={movie.review}
          date={movie.date}
        />
      ))}
    </div>
  );
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  justifyItems: 'center',
  gap: '1rem',
  padding: '2rem',
};

const Movies = () => {


  return (
    <div>
            <div>
            <Navbar />
        </div>
        <div>
            <MovieGrid /> 
        </div>
    </div>
  );
};

export default Movies;
