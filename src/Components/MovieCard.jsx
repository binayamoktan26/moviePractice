import React from "react";

export const MovieCard = ({ searchMovie, deleteFunc, handleOnAddMovie }) => {
  if (!searchMovie || !searchMovie.Title) {
    return <p>Loading...</p>; // या null
  }
  const { Poster, Title, imdbRating, Plot, mood, imdbID } = searchMovie;
  // console.log(searchMovie);
  // const poster = "https://www.omdbapi.com/src/poster.jpg";
  return (
    <div className="container">
      <div className="row movie-card-item p-2 rounded-3 text-dark ">
        <div className="col-md">
          <img src={Poster} alt="" />
        </div>
        <div className="col-md">
          <h2>{Title}</h2>
          <p> IMDB rating :{imdbRating}</p>
          <p> {Plot?.slice(0, 75)}...</p>
          {!mood && (
            <div className=" d-flex gap-2 mt-2 ">
              <button
                onClick={() => {
                  handleOnAddMovie("drama");
                }}
                className="btn btn-info  btn-sm flex-grow-1"
              >
                Drama
              </button>
              <button
                onClick={() => {
                  handleOnAddMovie("action");
                }}
                type="button"
                className="btn btn-warning btn-sm flex-grow-1"
              >
                action
              </button>
            </div>
          )}
          <div className="  d-grid mt-3">
            <button
              onClick={() => {
                deleteFunc(imdbID);
              }}
              type="button"
              className="btn btn-danger btn-sm"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
