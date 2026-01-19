import { useParams, useNavigate } from "react-router-dom";  
import { useMovieDetails, useToggleFavorite} from "../hooks/useMovies";
import '../styles/Details.css'

function Details(){
    const {id} = useParams();
    const navigate = useNavigate();
    const {data, isLoading, error} = useMovieDetails(id);
    const {mutate} = useToggleFavorite();

    if (isLoading) return <div className="loading">Loading movie details...</div>
    if (error) return <div className="error">Error loading movie: {error.message}</div>
    
    const movie = data.data.data;
    return(
        <div className="details-container">
            <div className="details">
                <img src={movie.posterUrl} alt={movie.title} className="details-poster" />
                <div className="details-info">
                  <h1>{movie.title}</h1>
                <p>Rating: {movie.rating}</p>
            <p>Year: {movie.releaseYear}</p>
             <p>Genre: {movie.genre}</p>
             <p>Director: {movie.director}</p>
             <p>{movie.description}</p>
                    
                    <div className="details-actions">
          <button 
                      className={movie.isFavorite ? 'btn-favorite active' : 'btn-favorite'}
                      onClick={()=> mutate({id: movie.id, isFavorite: !movie.isFavorite})}
               >
                          {movie.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
               </button>
           <button className="btn-back" onClick={()=> navigate('/')}>Back to Home</button>
        </div>
       </div>
           </div>
        </div>
    )
}
export default Details;
