const mysql = require('mysql2');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const pool = mysql.createPool({
    host: process.env.HOST || 'localhost',
    user: process.env.USER || 'root',
    database: process.env.DATABASE,
    password: process.env.PASSWORD || ''
});
//error handling for database connection
pool.getConnection((err, connection) => {
    if(err){
        console.error('Error connecting to database:', err);
    } else {
        console.log('Connected to database');
        connection.release();
    }
});
module.exports = pool.promise();