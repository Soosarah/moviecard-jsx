export default function MovieCard({ movie }) {
    return (    
        <div className="movie">
            <img src={movie.Poster} alt={movie.Title} />
            <h2>{movie.Title}</h2>  
              <p>{movie.description}</p>
              <p>{movie.rating}</p>
        </div>
    )
}   