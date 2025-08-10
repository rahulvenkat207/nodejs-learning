const fs = require('fs');

const getText = (path) => {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf-8', (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data);
      }
    });
  });
};

// getText("C:/fullstack/nodejs/content/one.txt")
//   .then((result) => console.log(result))
//   .catch((err) => console.log("Error:", err));

const start = async() =>{
    try{
        const first = await getText("C:/fullstack/nodejs/content/one.txt")
        
    }
    catch(error){
        console.log(error);
    }
}

start()






