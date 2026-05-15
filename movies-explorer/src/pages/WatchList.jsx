import { useWatchlist } from "../context/WatchlistContext";
import './WatchList.css';
import {useNavigate} from 'react-router-dom';
function WatchList() {
  const { watchlist, removeFromWatchlist } = useWatchlist();
  const navigate = useNavigate();

  if (watchlist.length === 0) {
    return <p>No movies in watchlist</p>;
  }

  return (
    <div className="watchlist-page">
       <button className="back-btn" onClick={() => navigate(-1)}>
    ←
  </button>
  <h1 className="watchlist-title">Your Watchlist</h1>

  <div className="watchlist-grid">
    {watchlist.map((movie) => (
      
      <div key={movie.id} className="watchlist-card" >
        <img
          className="watchlist-poster"
          src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
          alt={movie.title}
        />

        <div className="watchlist-info">
          <p className="watchlist-movie-title">{movie.title}</p>

          <button
            className="remove-btn"
            onClick={() => removeFromWatchlist(movie.id)}
          >
            Remove
          </button>
        </div>
      </div>
    ))}
  </div>
</div>
  );
}

export default WatchList;