import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const API_KEY = "0cd0f70ea2494c95e18f6b4467386f69";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailerUrl, setTrailerUrl] = useState("");

  useEffect(() => {
    const fetchMovie = async () => {
      const res = await fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=videos,credits`);
      const data = await res.json();

      const trailer = data.videos.results.find(
        (vid) => vid.type === "Trailer" && vid.site === "YouTube"
      );

      setMovie({
        title: data.title,
        overview: data.overview,
        releaseDate: data.release_date?.slice(0, 4),
        genres: data.genres.map(g => g.name),
        cast: data.credits.cast.slice(0, 5).map(c => c.name),
        posterUrl: data.poster_path ? `${IMAGE_BASE}${data.poster_path}` : "",
      });

      setTrailerUrl(trailer ? `https://www.youtube.com/embed/${trailer.key}` : "");
    };

    fetchMovie();
  }, [id]);

  if (!movie) {
    return <div className="loading-message">Loading...</div>;
  }

  return (
    <section className="movie-detail-section">
      <div className="video-container">
        {trailerUrl ? (
          <iframe src={trailerUrl} title="Trailer" allowFullScreen className="video-player" />
        ) : (
          <div className="no-trailer">Trailer not available</div>
        )}
      </div>
      <div className="movie-info-container">
        <img src={movie.posterUrl} alt={movie.title} className="movie-poster" />
        <div className="movie-details-content">
          <h2 className="movie-title">{movie.title}</h2>
          <p className="movie-meta">{movie.releaseDate} | {movie.genres.join(', ')}</p>
          <p className="movie-description">{movie.overview}</p>
          <div className="cast-section">
            <h3>Top Cast</h3>
            <ul className="cast-list">
              {movie.cast.map((actor, idx) => <li key={idx}>{actor}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MovieDetail;
