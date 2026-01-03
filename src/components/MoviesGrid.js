import React from "react";
import '../styles.css';
import { useState } from "react";
import MovieCard from "./MovieCard";

export default function MoviesGrid({movies, watchlist, toggleWatchlist}) {

  const [searchKey, setSearchKey] = useState("");
  const [genre, setGenre] = useState("All Genres");
  const [rating, setRating] = useState("All");



  const filteredMovies = 
  movies.filter(m => m.title.toLowerCase().includes(searchKey.toLowerCase()))
  .filter(m => genre === ("All Genres") ? true : m.genre.toLowerCase() === (genre.toLowerCase()))
  .filter(m => {
    if (rating === "All") return true;
    if (rating === "Good" && m.rating >= 8) return true;
    if (rating === "Ok" && m.rating >= 6 && m.rating < 8) return true;
    if (rating === "Bad" && m.rating < 6) return true;
    
    return false;
  })
  // .filter(m => !rating === ("All Genre") && m.genre.toLowerCase === (rating.toLowerCase()));

  return (
    <div>
      <input 
      type="text"
      placeholder="search movies..."
      className="search-input"
      onChange={ (e) => setSearchKey(e.target.value)}/>

      <div className="filter-bar">
        <div className="filter-slot">
          <label>Genre</label>
          <select className="filter-dropdown" value={genre} onChange={(e) => setGenre(e.target.value)}>
            <option>All Genres</option>
            <option>Drama</option>
            <option>Fantasy</option>
            <option>Horror</option>
            <option>Action</option>
          </select>
        </div>
        <div className="filter-slot">
          <lable>Rating</lable>
          <select className="filter-dropdown" value={rating} onChange={(e) => setRating(e.target.value)}>
            <option>All</option>
            <option>Good</option>
            <option>Ok</option>
            <option>Bad</option>
          </select>
        </div>
      </div>

      <div className="movies-grid">
      {
        filteredMovies.map((movie) => 
          <MovieCard key={movie.id} movie={movie} isWatchlisted={watchlist.includes(movie.id)} toggleWatchlist={toggleWatchlist}/>
        )
      }
      </div>
    </div>
  );
}

