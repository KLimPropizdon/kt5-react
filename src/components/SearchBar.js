import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchMovies } from '../features/movies/moviesSlice';

const SearchBar = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector(state => state.movies.searchTerm);

  const handleSearchChange = (e) => {
    dispatch(searchMovies(e.target.value));
  };

  return (
    <div className="mb-4">
      <div className="input-group input-group-lg">
        <span className="input-group-text bg-primary text-white">
          <i className="fas fa-search"></i>
        </span>
        <input
          type="text"
          className="form-control"
          placeholder="Поиск фильмов по названию..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
      </div>
    </div>
  );
};

export default SearchBar;