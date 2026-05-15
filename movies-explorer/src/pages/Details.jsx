import { useEffect, useState } from "react";
import { useParams,useNavigate  } from "react-router-dom";
import { fetchMovieDetails } from "../services/api";
import "./Details.css";
import { useWatchlist } from "../context/WatchlistContext";

function Details() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const navigate = useNavigate();
  const { addToWatchlist } = useWatchlist();
  useEffect(() => {
    const getMovie = async () => {
      const data = await fetchMovieDetails(id);
      setMovie(data);
    };

    getMovie();
  }, [id]);

  if (!movie) return <p className="text-white">Loading...</p>;

  return (
    <div
  className="details-hero"
  style={{
    backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
  }}
>
  <div className="overlay">
    {/* 👇 ADD BUTTON HERE */}
  <button className="back-btn" onClick={() => navigate(-1)}>
    ←
  </button>
    <div className="details-content">
      <img
        className="poster"
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />

      <div className="info">
  <h1 className="title">{movie.title}</h1>

  <div className="meta">
    <span>{movie.release_date?.split("-")[0]}</span>
    <span> • {movie.runtime} min </span>
    <span>
       • {movie.genres?.map((g) => g.name).join(", ")}
    </span>
  </div>

  <p className="vote">⭐ {movie.vote_average.toFixed(1)}</p>

  <p className="overview">{movie.overview}</p>

  <div className="extra">
    <p><strong>Language: </strong> {movie.original_language}</p>
    <p><strong>Popularity: </strong> {Math.round(movie.popularity)}</p>
  </div>
  <button
  className="watch-btn"
  onClick={() => addToWatchlist(movie)}
>
  ❤️ Add to Watchlist
</button>
</div>

    </div>
  </div>
</div>
  );
}

export default Details;