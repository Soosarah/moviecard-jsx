
import { useState } from "react";
import MovieList from "./MovieList";
import Filter from "./Filter";
import './App.css';

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief who steals corporate secrets through dream-sharing.",
      posterURL: "https://m.media-amazon.com/images/M/MV5BZjhkNjM0ZTMtNGM5MC00ZTQ3LTk3YmYtZTkzYzdiNWE0ZTA2XkEyXkFqcGc@._V1_.jpg",
      rating: 5,
    },
    {
      title: "Interstellar",
      description: "Explorers travel through a wormhole in space.",
      posterURL: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10543523_p_v8_as.jpg",
      rating: 8,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [rateFilter, setRateFilter] = useState(0);
 
 const filteredMovies = movies.filter((movie) => {
  const matchesTitle = titleFilter
    ? movie.title.toLowerCase().includes(titleFilter.toLowerCase())
    : true; 

    const matchesRating = rateFilter > 0
    ? movie.rating === rateFilter
    : true;

  return matchesTitle && matchesRating;
});

  const addMovie = () => {
    const newMovie = {
      title: prompt("Enter movie title:"),
      description: prompt("Enter description:"),
      posterURL: prompt("Enter poster URL:"),
      rating: Number(prompt("Enter rating (0-10):")),
    };
    setMovies([...movies, newMovie]);
  };

  return (
    <div>
      <h1> Movie App</h1>
      <Filter setTitleFilter={setTitleFilter} setRateFilter={setRateFilter} />
      <button onClick={addMovie}>Add Movie</button>
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
