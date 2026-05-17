const db = require('../../db')

const getMovie = (callback) => {
    const sql = "SELECT id, title, director, year, genre, IF(viewed = 1, 'Yes', 'No') AS viewed FROM movies";

    db.query(sql, callback)
}

const addMovie = (movie, callback) => {
    const sql = 'INSERT INTO movies(title, director, year, genre, viewed) VALUES (?, ?, ?, ?, ?)'

    db.query(sql,[movie.title, movie.director, movie.year, movie.genre, movie.viewed],callback)
}


const  updateMovie = (id, movie, callback)  => {
    const sql = 'UPDATE movies SET title = ?, director = ?, year = ?, genre = ?, viewed = ? WHERE id = ?'

    db.query(sql, [movie.title, movie.director, movie.year, movie.genre, movie.viewed, id], callback)
}

const deleteMovie = (id, callback) => {
    const sql = 'DELETE FROM movies WHERE id = ?'

    db.query(sql, [id], callback)
}


module.exports = {
    getMovie,
    addMovie,
    updateMovie,
    deleteMovie
}