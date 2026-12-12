import { type IMovieInput, type IMovie} from "../models/movies.models.js";
import { MovieModel } from "../models/movies.models.js";
import { movies } from "../seed.js";

// Les filtres de GET /api/movies, déjà vérifiés par le controller.
export interface IMovieFilters {
  q: string;
  genre: string;
  sort: string;
  page: number;
  pageSize: number;
}

export async function findAllGenres(): Promise<string[]> {
  const genres:string[]=await MovieModel.distinct("genres").exec();
  return genres.sort();
}

/*export function findMovieById(id: number): IMovie | undefined {
  return movies.find((movie) => movie.id === id);
}
*/
export async function searchMovies(filters: IMovieFilters) {
  const filter:{title?:{regex:string,options:"i"},genres?:string}={};
  const query=filters.q.trim();
  if(query!==""){
    filter.title={$regex:query,$options:"i"};
  }
  if(filters.genre!==""){
    filter.genres=filters.genre;
  }
  const sort:Record<string,1|-1>={};
  if(filters.sort==="rating"){
    sort.ratingAverage=-1;
  }else if(filters.sort==="year"){
    sort.year=-1;
  }else if(filters.sort==="title"){
    sort.title=1;
  }
  const skip=(filters.page-1)*filters.pageSize;
  const items=await MovieModel.find(filter).sort(sort).skip(skip).limit(filters.pageSize).exec();
  const totalCount=await MovieModel.countDocuments(filter).exec();
  return {
    items,
    totalCount,
    page:filters.page,
    pageSize:filters.pageSize,
  }
}
export async function findMovieById(id:string){
  return await MovieModel.findById(id).exec();
}

export async function insertMovie(input: IMovieInput): IMovie {
  const movie: IMovie =await MovieModel.create(input);
  
  
  return movie;
}

/*export function replaceMovie(id: number, input: IMovieInput): IMovie | undefined {
  const index = movies.findIndex((movie) => movie.id === id);
  if (index === -1) return undefined;

  const oldMovie = movies[index];
  const updatedMovie: IMovie = {
    ...oldMovie,
    title: input.title.trim(),
    year: input.year,
    genres: input.genres,
    durationMinutes: input.durationMinutes,
    synopsis: input.synopsis,
    posterUrl: input.posterUrl,
  };
  movies[index] = updatedMovie;
  return updatedMovie;
}

export function removeMovie(id: number): IMovie | undefined {
  const index = movies.findIndex((movie) => movie.id === id);
  if (index === -1) return undefined;
  const deletedMovie = movies[index];
  movies.splice(index, 1);
  return deletedMovie;
}
*/