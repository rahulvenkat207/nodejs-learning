const express = require('express');
const fs = require('fs');
const { json } = require('stream/consumers');
let app = express();

app.use(express.json())

const movies = JSON.parse(fs.readFileSync("C:/fullstack/nodejs/nodejswithexpress/data/movies.json"));



//route = http method + url

//Get - api/v1/movies
app.get('/api/v1/movies',(req,res)=>{
    res.status(200).json({
        status:"success",
        count : movies.length,
        data: {
            movies: movies
        }
    });
});
// call back fuction is route handler

//Get - api/v1/movies/id
app.get('/api/v1/movies/:id',(req,res)=>{
    // console.log(req.params)
    const id = +(req.params.id);
    let movie = movies.find(el=> el.id === id);
    console.log(movie)

    if(!movie){
        return res.status(404).json({
            status :"fail",
            message : "Mvoie with Id "+ id+ "is not found"
        })
    }
    res.status(200).json({
        status : 200,
        data: {
            movie: movie
        }
    })
    

});


//Post -api/v1/movies

app.post("/api/v1/movies",(req,res)=>{
    //console.log(req.body);
    const newID = movies[movies.length - 1].id + 1;
    const newMovie = Object.assign({id:newID},req.body);

    movies.push(newMovie);

    fs.writeFile("C:/fullstack/nodejs/nodejswithexpress/data/movies.json",JSON.stringify(movies),(err)=>{
        res.status(201).json({
            status: "success",
            data: {
                movie: newMovie
            }
        });
    });

    res.send("created");
});

app.patch("/api/v1/movies/:id",(req,res)=>{
    const id = +(req.params.id);
    let movieToUpdate = movies.find(el=> el.id === id );
    if(!movieToUpdate){
        return res.status(404).json({
            status :"fail",
            message : "Mvoie with Id "+ id+ "is not found"
        })
    }
    let index = movies.indexOf(movieToUpdate);
    
    const  updatedMovie = Object.assign(movieToUpdate,req.body);

     fs.writeFile("C:/fullstack/nodejs/nodejswithexpress/data/movies.json",JSON.stringify(movies),(err)=>{
        res.status(201).json({
            status: "success",
            data: {
                movie: updatedMovie 
            }
        });

    });

    
});

app.delete("/api/v1/movies/:id",(req,res)=>{
    const id = +(req.params.id);
    const movieToDelete = movies.find(el => el.id === id);
    if(!movieToDelete){
        return res.status(404).json({
            status :"fail",
            message : "Mvoie with Id "+ id+ "is not found"
        })
    }
    let index = movies.indexOf(movieToDelete)

    movies.splice(index,1);
        fs.writeFile("C:/fullstack/nodejs/nodejswithexpress/data/movies.json",JSON.stringify(movies),(err)=>{
        res.status(201).json({
            status: "success",
            data: {
                movie: movieToDelete
            }
        });

    });


})



//create a server
const port = 3000;
app.listen(port,()=>{
    console.log("Server has started")
})