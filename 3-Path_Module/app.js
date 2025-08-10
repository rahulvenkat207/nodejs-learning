const path = require('path');
const fullPath = path.join('folder', 'subfolder', 'file.txt');
console.log(fullPath); 
const absolutePath = path.resolve('folder', 'file.txt');
console.log(absolutePath);
console.log(path.basename('/folder/file.txt')); 
console.log(path.dirname('/folder/file.txt'));

console.log(path.extname('/folder/file.txt')); // .txt

console.log(path.parse('/folder/file.txt'));

const parsed = {
  dir: '/folder',
  base: 'file.txt'
};
console.log(path.format(parsed)); 


console.log(path.sep); 

// folder\subfolder\file.txt
// C:\fullstack\nodejs\3-Path_Module\folder\file.txt
// file.txt
// /folder
// .txt
// {
//   root: '/',
//   dir: '/folder',
//   base: 'file.txt',
//   ext: '.txt',
//   name: 'file'
// }
// /folder\file.txt
// \