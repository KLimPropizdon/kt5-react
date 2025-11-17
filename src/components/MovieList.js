import React from 'react';
import { useSelector } from 'react-redux';
import MovieCard from './MovieCard';

const MovieList = () => {
  const { filteredItems, searchTerm } = useSelector(state => state.movies);

  if (filteredItems.length === 0 && searchTerm) {
    return (
      <div className="text-center py-5">
        <h4 className="text-muted">Фильмы по запросу "{searchTerm}" не найдены</h4>
      </div>
    );
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
      {filteredItems.map(movie => (
        <div key={movie.id} className="col">
          <MovieCard movie={movie} />
        </div>
      ))}
    </div>
  );
};

export default MovieList;