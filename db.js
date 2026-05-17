const mysql = require('mysql2')

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'movies'
})

connection.connect((error) => {
    if(error) {
        console.log('Error of connection into Database')
    }
    else {
        console.log('Connection Successfully!')
    }
})

module.exports = connection