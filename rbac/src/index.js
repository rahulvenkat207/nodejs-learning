const express = require('express');
const dotenv = require('dotenv');
const pool = require('./models/db.js');

const app = express();

dotenv.config();

// check db connection 
pool.connect((err,client,release)=>{
    if(err){
        return console.error('Error in connection',err.stack);
    }
    client.query('SELECT NOW()',(err,result)=>{
        release()
        if(err){
            return console.error('Error executing query',err.stack);
        }
        console.log('Connected to Database');
    })
})

//Middleware
app.use(express.json());

//Routes

//Start the Sever

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Server is runnig at port ${PORT}`)
})
