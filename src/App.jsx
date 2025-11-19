import { useEffect, useState } from "react";
import "./App.css";
import Display from "./Components/Display";
import Hero from "./Components/Hero";

import {
  storeInLocalStorage,
  accessFromLocalStorage,
} from "./Utils/LocalStorage.js";
function App() {
  useEffect(() => {
    const mvList = accessFromLocalStorage();
    mvList?.length && setMovieList(mvList);
  }, []);
  const [movieList, setMovieList] = useState([]);
  const addMovieList = (movie) => {
    const tempMovieList = movieList.filter(
      (item) => item.imdbID !== movie.imdbID
    );
    setMovieList([...tempMovieList, movie]);
    storeInLocalStorage([...tempMovie, movie]);
  };
  const handleOnDeleteMovie = (imdbID) => {
    confirm("are you sure to delete this movie from the list") &&
      setMovieList(movieList.filter((mv) => mv.imdbID !== imdbID));
  };
  return (
    <div className="wrapper">
      {/* hero  */}
      <Hero addMovieList={addMovieList} />
      {/* Display  */}

      <Display
        movieList={movieList}
        handleOnDeleteMovie={handleOnDeleteMovie}
      />
    </div>
  );
}

export default App;
