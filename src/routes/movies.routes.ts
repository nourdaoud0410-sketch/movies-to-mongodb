import express from "express";
import {getGenres,getMovies,getMovieById,createMovie } from "../controllers/movies.controller.js";


// Monté sur /api/movies dans app.ts
const router = express.Router();

// ---------- Public ----------


//get all genres
router.get("/genres", getGenres);
// GET /api/movies?q=&genre=&sort=&page=&pageSize= -> 200 IMoviePage
router.get("/", getMovies);
// GET /api/movies/:id -> 200 IMovie | 400 | 404
router.get("/:id", getMovieById);

// POST /api/movies -> 201 IMovie | 400 | 401 | 403
router.post("/", createMovie);

/*// PUT /api/movies/:id -> 200 IMovie | 400 | 401 | 403 | 404
router.put("/:id",  updateMovie);

// DELETE /api/movies/:id -> 200 IMovie (le film supprimé) | 400 | 401 | 403 | 404
router.delete("/:id",  deleteMovie);*/

export default router;
