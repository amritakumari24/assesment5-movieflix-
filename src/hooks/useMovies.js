import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query'
import {fetchMovies, fetchMoviesById, fetchFavorites, toggleFavorite} from '../services/api'

export function useMovies() {
  return useQuery({
    queryKey: ['movies'],
    queryFn: fetchMovies
  })
}

export function useFavorites() {
  return useQuery({
    queryKey: ['favorites'],
    queryFn: fetchFavorites
  })
}
  
export  const useMovieDetails = (id) => {
  return useQuery({
    queryKey: ['movie', id],
    queryFn: () => fetchMoviesById(id)
  })
}

export const useToggleFavorite = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({id, isFavorite}) => toggleFavorite(id, isFavorite),
    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['movies']})
      queryClient.invalidateQueries({queryKey: ['favorites']})
    }
  })
}
