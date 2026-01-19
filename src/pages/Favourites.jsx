import { useFavorites } from "../hooks/useMovies"; 
import MovieCard from "../components/MovieCard";
import '../styles/Favourites.css'

function Favourites(){
    const {data, isLoading, error} = useFavorites();

    
    if (isLoading) return <div className="loading">Loading favorite movies...</div>


    if (error) return <div className="error">Error loading favorites: {error.message}</div>
    
    const favoriteMovies = data?.data?.data || [];
    
    return(
        <div className="favorites-container">
            <h1>My Favorites</h1>
            <p className="favorites-count">{favoriteMovies.length} {favoriteMovies.length === 1 ? 'movie' : 'movies'} in your favorites</p>
            {favoriteMovies.length === 0 ? (
                <div className="empty-state">
          <p>No favorite movies found.</p>
      <p>Start adding movies to your favorites!</p>
                </div>
            ) : (
                <div className="grid">
                    {favoriteMovies.map(movie=>(
                        <MovieCard key={movie.id} movie={movie} />
            ))}
                </div>
            )}
        </div>
    )
}
export default Favourites;
