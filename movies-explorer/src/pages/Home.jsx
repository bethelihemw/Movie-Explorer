import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { searchMovies, fetchTrending } from "../services/api";
import "./Home.css";

function Home() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // ✅ FIXED (no space)
    const [page, setPage] = useState(1);

  useEffect(() => {
    const getMovies = async () => {
      try {
        let data;

        if (searchTerm.trim() !== "") {
          // ✅ only search if user typed something
          data = await searchMovies(searchTerm);
        } else {
          // ✅ otherwise show trending
          data = await fetchTrending(page);
        }

        setMovies(data || []);
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    getMovies();
  }, [searchTerm, page]);

  return (
    <div>
      <nav className="navbar">
        <h1 className="logo">
          <Link to="/">Movie Explorer</Link>
        </h1>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/watchlist">WatchList</Link>
        </div>
      </nav>

      <div className="container">
        <h1>
          {searchTerm.trim() !== "" ? "Search Results" : "Trending Movies"}
        </h1>

        <input
          type="text"
          placeholder="Search Movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search"
        />

        <div className="grid">
          {movies.length === 0 ? (
            <p style={{ textAlign: "center" }}>Loading...</p>
          ) : (
            movies.map((movie) => (
              <Link to={`/movie/${movie.id}`} key={movie.id} className="movie-link">
              <div className="grid">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
                <h2 className="titles">{movie.title}</h2>
              </div>
            </Link>
            ))
          )}
        </div>
        <div className="pagination">
            <button 
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
            >
                ⬅ Prev
            </button>

            <span>Page {page}</span>

            <button onClick={() => setPage((p) => p + 1)}>
                Next ➡
            </button>
            </div>
      </div>
    </div>
  );
}

export default Home;
