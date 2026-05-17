const express = require('express');
const app = express()
const port = 3000;

const moviesRouters = require('./src/routes/movies')

app.use(express.json())

app.use('/movies', moviesRouters)

app.listen(port, () => {
    console.log(`Server Running on http://localhost:${port}`);
});