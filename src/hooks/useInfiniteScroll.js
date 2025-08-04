import { useEffect, useState, useRef } from 'react';

const API_KEY = "0cd0f70ea2494c95e18f6b4467386f69";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

const useInfiniteScroll = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const loaderRef = useRef(null);

  const fetchMovies = async () => {
    setIsLoading(true);
    const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${page}`);
    const data = await res.json();
    const newMovies = data.results.map(m => ({
      id: m.id,
      title: m.title,
      posterUrl: m.poster_path ? `${IMAGE_BASE}${m.poster_path}` : '',
    }));
    setMovies(prev => [...prev, ...newMovies]);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchMovies();
  }, [page]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPage(prev => prev + 1);
      }
    });

    if (loaderRef.current) observer.observe(loaderRef.current);
    return () => observer.disconnect();
  }, []);

  return { movies, isLoading, loaderRef };
};

export default useInfiniteScroll;
