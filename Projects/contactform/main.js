const fs = require('fs');
const { resolve } = require('path');

// var read = fs.readFile("readme.md",'utf-8',(err,data)=>{
//   if(err){
//     console.log("error");
//   }
//   console.log(data);
// })

var read = new Promise((resolve, reject) =>{
  fs.readFile("main1.js","utf-8",(err,data) => resolve(data))
});

read.then(data=> console.log(`hamara yaha ${data} asia hotha hai`))

