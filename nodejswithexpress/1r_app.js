

const fs = require('fs');
const express = require('express');

const app = express();
app.use(express.json());

//read the data from file

const products = JSON.parse( fs.readFileSync("data/products.json"));

const getAllProducts = (req,res)=>{
    res.status(200).json({
        status : "success",
        data :{ products
        }
    });
}

const addProduct = (req,res)=>{
     const index = products[products.length -1].id + 1;
     const newProduct = Object.assign({id:index},req.body);
     products.push(newProduct);

     fs.writeFile("data/products.json",JSON.stringify(products),(err)=>{
        res.status(200).json({
            status: "Success",
            data : newProduct          
        });
     });
}

const getProductById = (req,res)=>{
    const id = +(req.params.id);
    const product = products.find(el => el.id === id);
     
    if(!product){
        res.status(400).json({
            status: "Fail",
            data : `The product with the ${id} is not found`
        });
 }
    res.status(200).json({
        status : "success",
        data :{ products
        }
    });
}

const updateProduct = (req,res)=>{
    const id = +(req.params.id);
    console.log(id)
     const productToUpdate = products.find(el => el.id === id);
     console.log(productToUpdate)
     
    if(!productToUpdate){
        res.status(400).json({
            status: "Fail",
            data : `The product with the ${id} is not found`
        });
 }
    
    Object.assign(productToUpdate,req.body);

    fs.writeFile("data/products.json",JSON.stringify(products),(err)=>{
        res.status(200).json({
            status: "Success",
            data : productToUpdate        
        });
     });
}

const deleteProduct = (req,res)=>{
    const id = +(req.params.id);
    console.log(id)
     const productToDelete = products.find(el => el.id === id);
     const index = products.indexOf(productToDelete);
     
    if(!productToDelete){
        res.status(400).json({
            status: "Fail",
            data : `The product with the ${id} is not found`
        });
 }

  products.splice(index,1);

  fs.writeFile("data/products.json",JSON.stringify(products),(err)=>{
        res.status(200).json({
            status: "Success",
            data : productToDelete       
        });
     });
}

app.get('/products',getAllProducts);
app.post('/products',addProduct );
app.get('/products/:id',getProductById);
app.patch('/products/:id',updateProduct);
app.delete('/products/:id',deleteProduct);

app.listen(3000,()=>{
    console.log("Server Started");
});