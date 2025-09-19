import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './MainContent.scss';
import { NavLink } from 'react-router-dom'; 
import { Link } from 'react-router-dom';


const OMDB_API_KEY = process.env.REACT_APP_OMDB_API_KEY;

const popularMovieIds = [
  'tt6718170',   // Super Mario Bros Movie
  'tt15398776',  // Oppenheimer
  'tt1160419',   // Dune
  'tt10366116',  // John Wick: Chapter 4
  'tt1085088',   // Avatar: The Way of Water
  'tt1630029',   // The Flash
  'tt4154796',   // Avengers: Endgame
  'tt1375666',   // Inception
  'tt0816692',   // Interstellar
  'tt0120737',   // The Lord of the Rings: The Fellowship of the Ring
  'tt0167260',  // The Lord of the Rings: The Return of the King
  'tt0133093',   // The Matrix
  'tt0110912',   // Pulp Fiction
  'tt0109830',   // Forrest Gump
  'tt0114369',   // Se7en
  'tt0120815',   // Saving Private Ryan
  'tt0137523',   // Fight Club
  'tt0102926',   // The Silence of the Lambs
  'tt0088763',   // Back to the Future
  'tt0099685',   // Batman
  'tt0076759',   // Star Wars: Episode IV - A New Hope
  'tt0080684',   // Star Wars: Episode V - The Empire Strikes Back
  'tt0086190',   // Star Wars: Episode VI - Return of the Jedi
  'tt0120689',   // The Green Mile
  'tt0114814',   // The Usual Suspects
  'tt0245429',   // Spirited Away
  'tt0112573',   // Braveheart
  'tt0103064',   // Terminator 2: Judgment Day
  'tt0095765',   // Indiana Jones and the Last Crusade
  'tt0073486',   // One Flew Over the Cuckoo's Nest
  'tt0047478',   // Seven Samurai
  'tt0050083',   // 12  Aristocrats
];

const trendingMovieIds = [
  'tt2283336',   // Transformers: Rise of the Beasts
  'tt2250912',   // Spider-Man: Homecoming
  'tt1877830',   // The Batman
  'tt6791350',   // Guardians of the Galaxy Vol. 3
  'tt1345836',   // Black Panther
  'tt4154756',   // Avengers: Infinity War
  'tt3501632',   // Thor: Ragnarok  
  'tt4154664',   // Avengers: Endgame
  'tt1085088',   // Avatar: The Way of Water
  'tt1630029',   // The Flash
  'tt0111161',   // The Shawshank Redemption
  'tt0068646',   // The Godfather
  'tt0071562',   // The Godfather: Part II
  'tt0468569',   // The Dark Knight
  'tt0050083',   // 12  Aristocrats 
  'tt0108052',   // Schindler's List
  'tt0167260',   // The Lord of the Rings: The Return of the King
  'tt0137523',   // Fight Club
  'tt0120737',   // The Lord of the Rings: The Fellowship of the Ring
  'tt1375666',   // Inception
  'tt0080684',   // Star Wars: Episode V - The Empire Strikes Back
  'tt0099685',   // Batman
  'tt0076759',   // Star Wars: Episode IV - A New Hope
  'tt0086190',   // Star Wars: Episode VI - Return of the Jedi
  'tt0110912',   // Pulp Fiction
  'tt0102926',   // The Silence of the Lambs
  'tt0120815',   // Saving Private Ryan
  'tt0114369',   // Se7en
  'tt0109830',   // Forrest Gump
  'tt0133093',   // The Matrix
  'tt0095765',   // Indiana Jones and the Last Crusade
  'tt0073486',   // One Flew Over the Cuckoo's Nest
  'tt0047478',   // Seven Samurai
];

const MainContent = ({ searchTerm }) => {
  const [heroMovie, setHeroMovie] = useState(null);
  const [popularMovies, setPopularMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);

  const handleWatchNow = (id) => {
    window.open(`https://www.imdb.com/title/${id}/`, "_blank");
  };

  useEffect(() => {
    if (!OMDB_API_KEY) {
      console.error("OMDb API key is missing! Check your .env file.");
      return;
    }

    const fetchData = async () => {
      try {
        const heroRes = await axios.get(
          `https://www.omdbapi.com/?t=Stranger%20Things&apikey=${OMDB_API_KEY}`
        );
        setHeroMovie(heroRes.data);

        const popularRes = await Promise.all(
          popularMovieIds.map(id =>
            axios.get(`https://www.omdbapi.com/?i=${id}&apikey=${OMDB_API_KEY}`).then(res => res.data)
          )
        );
        setPopularMovies(popularRes);

        const trendingRes = await Promise.all(
          trendingMovieIds.map(id =>
            axios.get(`https://www.omdbapi.com/?i=${id}&apikey=${OMDB_API_KEY}`).then(res => res.data)
          )
        );
        setTrendingMovies(trendingRes);
      } catch (err) {
        console.error("Fetching failed:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Search effect
  useEffect(() => {
    if (!searchTerm) {
      setSearchResults([]);
      return;
    }
    if (!OMDB_API_KEY) return;
    setSearchLoading(true);
    axios.get(`https://www.omdbapi.com/?s=${encodeURIComponent(searchTerm)}&apikey=${OMDB_API_KEY}`)
      .then(res => {
        if (res.data.Search) {
          setSearchResults(res.data.Search);
        } else {
          setSearchResults([]);
        }
      })
      .catch(err => {
        setSearchResults([]);
      })
      .finally(() => setSearchLoading(false));
  }, [searchTerm]);

  if (loading) {
    return (
      <main className="main-content">
        <div className="spinner"></div>
      </main>
    );
  }

  return (
    <main className="main-content">
      {/* Search Results */}
      {searchTerm && (
        <section className="main-content__section">
          <h2 className="main-content__section-title">Search Results</h2>
          {searchLoading ? (
            <div className="spinner"></div>
          ) : searchResults.length > 0 ? (
            <div className="main-content__movie-list">
              {searchResults.map((movie, idx) => (
                <div className="main-content__movie-card" key={idx}>
                  <img src={movie.Poster !== "N/A" ? movie.Poster : "/no-poster.png"} alt={movie.Title} />
                  <span>{movie.Title}</span>
                </div>
              ))}
            </div>
          ) : (
            <p style={{ color: "#ccc" }}>No results found.</p>
          )}
        </section>
      )}

      {/* Hero Section */}
      {heroMovie && !searchTerm && (
        <section className="main-content__hero">
          <div className="main-content__hero-overlay">
            <h1 className="main-content__title">{heroMovie.Title}</h1>
            <div className="main-content__meta">
              <span>{heroMovie.Year}</span>
              <span className="dot"></span>
              <span>
                {heroMovie.totalSeasons ? `${heroMovie.totalSeasons} Seasons` : 'TV Series'}
              </span>
            </div>
            <p className="main-content__desc">{heroMovie.Plot}</p>
            <button 
              className="main-content__button" 
              type="button"
              aria-label="Watch Now"
              title="Watch Now"
              rel="noopener noreferrer"
              target="_blank"

              onClick={() => handleWatchNow(heroMovie.imdbID)}
            >
              <button className="main-content__button-icon" aria-hidden="true">
              </button>
              Watch Now
            </button>
          </div>
          <div className="main-content__hero-bg">
            <img src={heroMovie.Poster} alt={heroMovie.Title} />
          </div>
        </section>
      )}

      {/* Popular Section */}
      {!searchTerm && (
        <section className="main-content__section">
          <h2 className="main-content__section-title">Popular</h2>
          <div className="main-content__movie-list">
            {popularMovies.map((movie, idx) => (
              <div className="main-content__movie-card" key={idx}>
                <img src={movie.Poster} alt={movie.Title} />
                <span>{movie.Title}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Trending Section */}
      {!searchTerm && (
        <section className="main-content__section">
          <h2 className="main-content__section-title">Trending Now</h2>
          <div className="main-content__movie-list">
            {trendingMovies.map((movie, idx) => (
              <div className="main-content__movie-card" key={idx}>
                <img src={movie.Poster} alt={movie.Title} />
                <span>{movie.Title}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default MainContent;