const http = require("http");
const fs = require("fs");
const url = require("url");

const myServer=http.createServer((req,res)=>{
    const log = `${Date.now()} : ${req.method} ${req.url} new req arrived\n`;
    if(req.url ==="/favicon.ico") return res.end()
    const myUrl = url.parse(req.url,true);
    console.log(myUrl);
    switch(myUrl.pathname){
        case "/" : res.end("Welcome to HomePage ");
        case "/about": 
        const userName = myUrl.query.myname;
        const userId = myUrl.query.userId;
            res.end(`Hey ${userName} you got your Id: ${userId}`);
}
    fs.appendFile("test.txt",log,()=>{
        console.log("hey ya server started");
        res.end("hey da! you receiving ")
    })
});

myServer.listen(3000,()=> console.log(`http://localhost:3000`))