const API_KEY = "f54f1af7";
const BASE_URL = "https://www.omdbapi.com/"

export const searchMovies = async (query) => {
    const responce = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`);
    const data = await responce.json()
    return data.results
};

