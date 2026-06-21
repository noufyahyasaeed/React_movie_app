const API_KEY = "5dc5f257378611947f40842eacbd8cd3"
const BASE_URI = "https://api.themoviedb.org/3"
export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URI}/movie/popular?api_key=${API_KEY}`);
    const data = await response.json()
    return data.results;
};

export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URI}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
        query)}`);
    const data = await response.json()
    return data.results;
};