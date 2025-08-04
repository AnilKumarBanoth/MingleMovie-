import React from 'react';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  return (
    <div className="movie-card" onClick={() => navigate(`/movies/${movie.id}`)}>
      <img
        src={movie.posterUrl}
        alt={movie.title}
        className="movie-poster"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = "https://placehold.co/400x600?text=No+Poster";
        }}
      />
      <div className="movie-card-title">
        <h3>{movie.title}</h3>
      </div>
    </div>
  );
};

export default MovieCard;
