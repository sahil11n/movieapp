// const API_KEY = "4a23b7b268021a5a48204f44da04f382";
const API_KEY = import.meta.env.VITE_MOVIE_API_KEY;
const API_URL="https://api.themoviedb.org/3";

export const getPopularMovies =  async () =>
{
const response = await fetch(`${API_URL}/movie/popular?api_key=${API_KEY}`);
const data = await response.json()
return data.results
}