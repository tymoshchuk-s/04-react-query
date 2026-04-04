import axios from "axios";
import type { Movie } from "../types/movie";

export interface MovieHttpResponse {
    results: Movie[];
    total_pages: number;
}

const API_URL = "https://api.themoviedb.org/3/search/movie";

export async function fetchMovies (queryValue:string, page:number): Promise<MovieHttpResponse> {
    const token = import.meta.env.VITE_TMDB_TOKEN;

    const config = {
        params: { query: queryValue, page },
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };

    const response = await axios.get<MovieHttpResponse>(API_URL, config)

    return response.data;
}