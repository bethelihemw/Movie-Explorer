const API_KEY = import.meta.env.VITE_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

/* 🔍 Search */
export const searchMovies = async (query) => {
  const res = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
  );
  const data = await res.json();
  return data.results;
};

/* 🔥 Trending (THIS was missing) */
export const fetchTrending = async (page = 1) => {
  try {
    const res = await fetch(
      `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&page=${page}`
    );

    const data = await res.json();
    return data.results || [];
  } catch (error) {
    console.error("Trending fetch failed:", error);
    return [];
  }
};
export const fetchMovieDetails = async (id) => {
  try {
    const res = await fetch(
      `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
    );

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Details fetch failed:", error);
    return null;
  }
};
// export const fetchMovieDetails = async (id) => {
//   const res = await fetch(
//     `${BASE_URL}/movie/${id}?api_key=${API_KEY}`
//   );
//   const data = await res.json();
//   return data;
// };
