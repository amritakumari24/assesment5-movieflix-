import {useMovies} from '../hooks/useMovies'
import MovieCard from '../components/MovieCard'
import '../styles/Home.css'

function Home(){
    const {data, isLoading, error} = useMovies()
    
    if (isLoading) return <div className="loading">Loading movies...</div>
    if (error) return <div className="error">Error loading movies: {error.message}</div>
    
    return(
        <div className="home-container">
   <h1>All Movies</h1>
            <div className="grid">
          {data.data.data.map(movie=>(
         <MovieCard key={movie.id} movie={movie} />
                ))}
  </div>
        </div>
    )
}
export default Home;
