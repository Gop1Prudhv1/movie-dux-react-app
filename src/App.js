import './App.css';
import './styles.css';
import Header from './components/Header';
import Footer from './components/Footer'
import MoviesGrid from './components/MoviesGrid';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Watchlist from './components/Watchlist';
import { useState, useEffect } from 'react';

function App() {

  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState([]);

  useEffect( () => { loadMovies()
    .then(movies => setMovies(movies))
    .catch((err) => console.log(err)) } , []);
  
  const toggleWatchlist = (movieId) => {
    setWatchlist(prev => prev.includes(movieId) ? prev.filter(id => id !== movieId) : [...prev, movieId])};

  return (
    <div className="App">
      <div className='container'>
      <Header></Header>


      <Router>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/watchlist">Watchlist</Link>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/" element={<MoviesGrid movies={movies} watchlist={watchlist} toggleWatchlist={toggleWatchlist}/>}></Route>
          <Route path="/watchlist" element={<Watchlist movies={movies} watchlist={watchlist} toggleWatchlist={toggleWatchlist}/>}></Route>
        </Routes>
      </Router>

      <Footer></Footer>
      </div>
    </div>
  );
}

async function loadMovies() {
  try {
    const res = await fetch("/movies.json");

    if (!res.ok) {
      throw new Error("Failed to load movies json");
    }

    return await res.json();
  } catch(err) {
    console.log(err);
    throw err;
  }
}

export default App;
