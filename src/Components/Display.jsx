import React, { useEffect, useState } from "react";
import { MovieCard } from "./MovieCard";

const Display = ({ movieList, handleOnAddMovie, handleOnDeleteMovie }) => {
  const [displayMoiveList, setDisplayMovieList] = useState([]);
  useEffect(() => {
    setDisplayMovieList(movieList);
  }, [movieList]);
  const handleOnFilter = (mood) => {
    if (mood === "all") {
      return setDisplayMovieList(movieList);
    }

    setDisplayMovieList(movieList.filter((item) => item.mood === mood));
  };

  return (
    <div className="container">
      <div className="bg-dark rounded-3 p-3">
        <div className="row">
          <div className="col mt-3">
            <div className="btn-group " role="group" aria-label="Basic example">
              <button
                onClick={() => handleOnFilter("all")}
                type="button"
                className="btn btn-primary"
              >
                All
              </button>
              <button
                onClick={() => handleOnFilter("drama")}
                type="button"
                className="btn btn-info"
              >
                Drama
              </button>
              <button
                onClick={() => handleOnFilter("action")}
                type="button"
                className="btn btn-warning"
              >
                Action
              </button>
            </div>
          </div>
          <div className=" mt-3 text-white">
            <p> {movieList.length}</p>
          </div>
        </div>
        {/* movie list  */}
        <div className="col mt-3 d-flex flex-wrap gap-3 justify-content-center">
          {displayMoiveList.map((item, i) => (
            <div key={i} className="">
              <MovieCard searchMovie={item} deleteFunc={handleOnDeleteMovie} />
            </div>
          ))}
          
        </div>
      </div>
    </div>
  );
};

export default Display;
