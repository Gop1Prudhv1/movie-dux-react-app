import React from "react";
import "../styles.css";
import MovieCard from "./MovieCard";


export default function Watchlist({movies, watchlist, toggleWatchlist}) {

  return(
    <>
    <div>
      <h1>Your Watchlist</h1>
    </div>
    <div className="movies-grid">
      {movies
      .filter(movie => watchlist.includes(movie.id))
      .map((movie) => 
         (<MovieCard key={movie.id} movie={movie} isWatchlisted={true} toggleWatchlist={toggleWatchlist}/>)
      )}
    </div>
    </>
  );
}