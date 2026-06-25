import { pool } from "../config/db.js";

export const createMovie = async (req, res) => {
  try {
    const {
      title,
      description,
      thumbnail_url,
      video_url,
      category
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO movies
      (
        title,
        description,
        thumbnail_url,
        video_url,
        category
      )
      VALUES($1,$2,$3,$4,$5)
      RETURNING *
      `,
      [
        title,
        description,
        thumbnail_url,
        video_url,
        category
      ]
    );

    res.json({
      success: true,
      movie: result.rows[0]
    });

  } catch(error) {
    console.log(error);

    res.status(500).json({
      success:false
    });
  }
};

export const getMovies = async(req,res)=>{
  try{

    const result = await pool.query(
      "SELECT * FROM movies ORDER BY id DESC"
    );

    res.json(result.rows);

  } catch(error){
    console.log(error);
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    await pool.query(
      "DELETE FROM movies WHERE id = $1",
      [id]
    );

    res.json({
      success: true,
      message: "Movie deleted"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false
    });
  }
};

export const updateMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      description,
      category,
      thumbnail_url,
      video_url,
    } = req.body;

    const result = await pool.query(
      `UPDATE movies
       SET title=$1,
           description=$2,
           category=$3,
           thumbnail_url=$4,
           video_url=$5
       WHERE id=$6
       RETURNING *`,
      [
        title,
        description,
        category,
        thumbnail_url,
        video_url,
        id,
      ]
    );

    

    res.json({
      success: true,
      movie: result.rows[0],
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
    });
  }
};

export const getMovieById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM movies WHERE id = $1",
      [id]
    );

    res.json(result.rows[0]);

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false
    });
  }
};  