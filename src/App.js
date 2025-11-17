import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovies } from './features/movies/moviesThunks';
import SearchBar from './components/SearchBar';
import MovieList from './components/MovieList';
import LoadingSpinner from './components/LoadingSpinner';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { status, error, filteredItems } = useSelector(state => state.movies);

  useEffect(() => {
    dispatch(fetchMovies());
  }, [dispatch]);

  let content;

  if (status === 'loading') {
    content = <LoadingSpinner />;
  } else if (status === 'failed') {
    content = (
      <div className="alert alert-danger text-center" role="alert">
        <h4 className="alert-heading">Ошибка загрузки фильмов</h4>
        <p>{error}</p>
        <button 
          className="btn btn-primary mt-2"
          onClick={() => dispatch(fetchMovies())}
        >
          Попробовать снова
        </button>
      </div>
    );
  } else if (status === 'succeeded') {
    content = (
      <>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-primary">
            Список фильмов 
            <span className="badge bg-secondary ms-2">{filteredItems.length}</span>
          </h2>
        </div>
        <SearchBar />
        <MovieList />
      </>
    );
  }

  return (
    <div className="App">
      <div className="container-fluid py-4">
        <header className="text-center mb-5">
          <h1 className="display-4 fw-bold text-primary">
            🎬 TV Maze Movies
          </h1>
          <p className="lead text-muted">
            Коллекция фильмов и сериалов с возможностью поиска
          </p>
        </header>
        <main>
          {content}
        </main>
      </div>
    </div>
  );
}

export default App;