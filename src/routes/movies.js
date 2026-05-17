const express = require('express')
const router = express.Router()

const moviesModel = require('../models/moviesModel')


router.get('/',  (req, res) => {
    
    moviesModel.getMovie((error, results) => {

        if(error) {
            res.status(500).send({error: 'Error getting movie'})
        }
        else {
            res.json(results)
        }

    })

})


router.post('/', (req, res) => {
    const movie = req.body
    
    moviesModel.addMovie(movie, (error, results) => {

        if(error) {
            res.status(500).send({error: 'Error adding movie'})
        }
        else {
            movie.id = results.insertId

            res.status(201).json(movie)
        }
    })

})


router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id)
    
    const movie = req.body
    
    moviesModel.updateMovie(id, movie, (error, results) => {

        if(error) {
            res.status(500).send({ error: 'Error updating Movie'})
        }
        else {

            if(results.affectedRows === 0) {
                res.status(404).send({ error: 'Movie not Found'})
            }
            else {
                res.send({ msg: 'Movie Updated'})
            }
        }

    })
})



router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id)
    
    moviesModel.deleteMovie(id, (error, results) => {

        if(error) {
            res.status(500).send({error: 'Error deleting Movie'})
        }
        else {

            if(results.affectedRows === 0) {
                res.status(404).send({ error: 'Movie not Found'})
            }
            else {
                res.send({ msg: 'Movie Deleted'})
            }
        
        }

    })

})

module.exports = router