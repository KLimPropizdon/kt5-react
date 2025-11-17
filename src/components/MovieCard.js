import React from 'react';
import { useDispatch } from 'react-redux';
import { removeMovie } from '../features/movies/moviesSlice';

const MovieCard = ({ movie }) => {
  const dispatch = useDispatch();

  const handleDoubleClick = () => {
    dispatch(removeMovie(movie.id));
  };

  return (
    <div 
      className="card h-100 movie-card"
      onDoubleClick={handleDoubleClick}
      style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
    >
      <img 
        src={movie.image?.medium || '/placeholder-image.jpg'} 
        className="card-img-top"
        alt={movie.name}
        style={{ height: '300px', objectFit: 'cover' }}
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/210x295/6c757d/ffffff?text=No+Image';
        }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate" title={movie.name}>
          {movie.name}
        </h5>
        
        <div className="mb-2">
          {movie.genres && movie.genres.length > 0 ? (
            <div>
              <small className="text-muted">Жанры:</small>
              <div>
                {movie.genres.map((genre, index) => (
                  <span key={index} className="badge bg-secondary me-1 mb-1">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <small className="text-muted">Жанры не указаны</small>
          )}
        </div>
        
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted">Рейтинг:</span>
            <span className={`badge ${
              movie.rating?.average ? 
              (movie.rating.average >= 8 ? 'bg-success' : 
               movie.rating.average >= 6 ? 'bg-warning' : 'bg-danger') : 
              'bg-secondary'
            }`}>
              {movie.rating?.average || 'N/A'}
            </span>
          </div>
        </div>
        
        <small className="text-muted mt-2">
          Двойной клик для удаления
        </small>
      </div>
    </div>
  );
};

export default MovieCard;