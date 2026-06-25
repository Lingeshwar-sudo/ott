import express from "express";
import {
  createMovie,
  getMovies,
  getMovieById,
  deleteMovie,
  updateMovie
} from "../controllers/movieController.js";

const router = express.Router();

router.post("/", createMovie);
router.get("/", getMovies);
router.get("/:id", getMovieById);
router.delete("/:id", deleteMovie);
router.put("/:id", updateMovie);


export default router;