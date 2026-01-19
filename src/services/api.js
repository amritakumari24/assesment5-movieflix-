import axios from 'axios';
const api = axios.create({
  baseURL: 'https://backendapi-cwp7.onrender.com/api'
})
export const fetchMovies = () => api.get('/movies');
export const fetchMoviesById = (id) => api.get(`/movies/${id}`);
export const fetchFavorites = () => api.get('/movies/favorites/list');
export const toggleFavorite = (id, isFavorite) => 
    api.put(`/movies/${id}/favorite`, { isFavorite });
export default api;
