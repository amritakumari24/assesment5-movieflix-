import {Link} from 'react-router-dom'

import '../styles/MovieCard.css'
import {useToggleFavorite} from '../hooks/useMovies'

function MovieCard({movie}) {
    const {mutate} = useToggleFavorite()
    const handleFavoriteClick = () => {
        mutate({id: movie.id, isFavorite: !movie.isFavorite})
    }
    return(
        <div className="movie-card">
            <Link to={`/movie/${movie.id}`}>
         <img src={movie.posterUrl} alt={movie.title} />
            </Link>
            <h3>{movie.title}</h3>
            <p className="movie-info">Rating: {movie.rating} | {movie.releaseYear} | {movie.genre}</p>
            <button
       className={movie.isFavorite? "fav active" : "fav"}
                onClick={handleFavoriteClick}
    >
                {movie.isFavorite? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
        </div>
    )
}
export default MovieCard;
