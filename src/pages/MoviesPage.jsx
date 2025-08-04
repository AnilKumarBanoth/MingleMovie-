import React from 'react';
import MovieCard from '../components/MovieCard';
import useInfiniteScroll from '../hooks/useInfiniteScroll';

const MoviesPage = () => {
  const { movies, isLoading } = useInfiniteScroll();

  return (
    <section className="home-page">
      <h2 className="home-title">All Movies</h2>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
      {isLoading && <p className="loading-message">Loading more movies...</p>}
    </section>
  );
};

export default MoviesPage;
