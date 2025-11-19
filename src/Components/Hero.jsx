import React, { useRef, useState } from "react";
import { MovieCard } from "./MovieCard";
import { useEffect } from "react";
import { fetchFromApi } from "../Utils/Axios";
import { randomChar } from "../Utils/RandomChar";

export default function Hero({ addMovieList }) {
  const [bgImg, setBgImg] = useState();
  const [searchMovie, setSearchMovie] = useState({});
  const shouldFetchRef = useRef(true);
  const searchRef = useRef("");
  const [searching, setSearching] = useState(false);
  useEffect(() => {
    if (shouldFetchRef.current) {
      fetchMovie(randomChar());
      shouldFetchRef.current = false;
    }
  }, []);

  const fetchMovie = async (str) => {
    const movie = await fetchFromApi(str);
    setSearchMovie(movie);
    console.log(movie);

    setBgImg(movie.Poster);
  };
  // console.log(searchMovie);

  // for search movie
  const handleOnSearch = () => {
    const str = searchRef.current.value;
    fetchMovie(str);
    searchRef.current.value = "";
    setSearching(false);
  };
  // end search movie
  // use of delete button

  const handleOnDelete = () => {
    setSearchMovie({});
  };
  const handleOnAddMovie = (mood) => {
    if (
      !searchMovie ||
      typeof searchMovie !== "object" ||
      Array.isArray(searchMovie)
    ) {
      return alert("SearchMovie data is not ready!");
    }

    addMovieList({
      ...searchMovie,
      mood,
    });

    setSearchMovie({});
    setSearching(true);
  };
  const movieStyle = {
    backgroundImage: `url(${bgImg})`,
    backgroundRepeat: "no-repeat",
    backgroundPosition: "center",
    backgroundSize: "cover",
    Height: "80vh",
  };
  return (
    <div>
      <nav className="  fixed-top py-2 ">
        <h1 className="container">Anime World</h1>
      </nav>
      {/* hero  */}
      <div
        className="hero d-flex justify-content-center align-items-center text-light  "
        style={movieStyle}
      >
        <div className="hero-content  ">
          <div className={searching ? "form-center" : "form-top"}>
            {searching && (
              <div className="text-center">
                <h1>Search Millions of Animes</h1>
                <p>Find aboud the Anime</p>
              </div>
            )}
            <div className="input-group mb-5">
              <input
                ref={searchRef}
                onFocus={() => setSearching(true)}
                type="text"
                className="form-control"
                placeholder="Search Anime  Name"
                aria-label="Search Movie by Name"
                aria-describedby="button-addon2"
              />
              <button
                onClick={handleOnSearch}
                className="btn btn-danger"
                type="button"
                id="button-addon2"
              >
                Search
              </button>
            </div>
          </div>
          {!searching && (
            <div className="movie-card showMovie">
              <MovieCard
                searchMovie={searchMovie}
                deleteFunc={handleOnDelete}
                handleOnAddMovie={handleOnAddMovie}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
