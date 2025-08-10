const fs = require('fs');

const data = fs.readFileSync('C:/fullstack/nodejs/content/one.txt','utf-8');

console.log(data);


try{
fs.writeFileSync('two.txt',data);
}
catch(err){
    console.log(err);
}