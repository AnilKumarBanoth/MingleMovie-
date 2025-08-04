import React from 'react';
import MovieCard from './MovieCard';
import useInfiniteScroll from '../hooks/useInfiniteScroll';

const HomePage = () => {
  const { movies, isLoading } = useInfiniteScroll();

  return (
    <section className="home-page">
      <h2 className="home-title">Trending Now</h2>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      {isLoading && <p className="loading-message">Loading more movies...</p>}
    </section>
  );
};

export default HomePage;
