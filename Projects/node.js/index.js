// const math = require ("./math") //access the module from the current directory ("./")

// console.log(math);

// ------------------------------------------

const fs = require("fs")

// fs.writeFileSync("./test.txt","heyyaaaaaa!")

// fs.writeFile("./test.txt","heyyaaa! wassup da!? " ,(data)=>{});

// const result = fs.readFileSync("./test.txt","utf-8")
// console.log(result);

// const result = fs.readFile("./test.txt","utf-8",(err,data)=>{
//     if(err){
//         console.log("error");
//     }else{
//         console.log(data);
//     }
// })

// fs.appendFileSync("./test.txt", "ma ma ma I'm in love the criminal ")

// fs.appendFile("./test.txt", "\n ma ma ma I'm in love the criminal ",(data)=>{})

//-------------------------------------------------------------------------------------------


// const http = require("http")

// const myServer = http.createServer((req,res)=>{
//     const log = `${Date.now()}  ${req.url}: new req recievedn\n`
//     fs.appendFile("test.txt",log,(err,data)=>{
//         switch(req.url){
//             case '/': res.end("Home");
//             break
//             case '/about' : res.end("I'm Sagar");
//             break
//             default:res.end("404 Not Found");
//         }        
//     });
// });
// myServer.listen(3000,()=> console.log(`http://localhost:${3000}`))