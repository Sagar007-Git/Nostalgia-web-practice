const express = require("express");
const app = express();
const fs = require("fs");
const mongoose = require("mongoose");
// const users = require("./MOCK_DATA.json");
const PORT = 3002;

//Connection with Mongoose
mongoose.connect('mongodb+srv://Sagarp-mngdb:%40Reliable007@cluster0.mvvtpm7.mongodb.net/youtube-app-1')
.then(()=> console.log("MongoDB connected"))
.catch(err => console.log("MongoDZB error",err));



//Schema 
const userSchema = new mongoose.Schema({
    //pass Schema 
    firstName:{
        type: String,
        require: true,
    },
    lastName:{
        type:String,
    },
    email: {
        type:String,
        require:true,
        unique: true,
    },
    jobTitle:{
        type:String,
    },
    gender:{
        type:String
    }
},{timestamps:true}
);


// create model
const User = mongoose.model("user",userSchema)


//middleware plugin!------------------------------------------
app.use(express.urlencoded({extended: false}));

app.use((req,res,next)=>{
    fs.appendFile('log.txt',`\n\ndate: ${Date.now()} \nIP adress: ${req.ip} \nmethod: ${req.method} \npath: ${req.path}`,
        (req,res)=>next())
})

app.use((req,res,next)=>{
    console.log("Hello from Middleware-1");
    req.myName = "Sagar Patil"
    // res.json({msg:"Hello from Middleware 1"})
    next()
})

app.use((req,res,next)=>{
    console.log(`Hello from ${req.myName} and Middleware-2`);
    // return res.json({msg:"Hello from Middleware 2"})
    next()
})


//ROUTEs------------------------------------
app.get('/users',async(req,res)=>{
    const allDbUsers = await User.find({});
    const html = `
    <ul>
      ${allDbUsers.map((user)=>`<li>${user.firstName} - ${user.email}</li>`).join("")}
    </ul>`;
    return res.send(html);
});
app.get('/api/users',async(req,res)=>{
    const allDbUsers = await User.find({});

    return res.json(allDbUsers)
});
app.post('/api/users',async(req,res)=>{
    const body = req.body;
    if (!body ||
        !body.first_name||
        !body.last_name||
        !body.email||
        !body.gender||
        !body.job_title ) {
            return res.status(400).json({msg: "All fields are req..."});
        }
    const result= await User.create({
        firstName:body.first_name,
        lastName: body.last_name,
        email: body.email,
        gender: body.gender,
        jobTitle: body.job_title

    });
    console.log("result",result);
    return res.status(201).json({ msg: "success"})
});
app.route('/api/users/:id')
.get(async(req,res)=>{
    const user = await User.findById(req.params.id);
    if(!user) return res.status(404).json({ error: "User not found"})
    return res.send(user);
    
})
.patch(async(req,res)=>{
    await User.findByIdAndUpdate(req.params.id,{ lastName:"changed"}); // can take the value from the frontend
    return res.json({status: "Changed"})
})
.delete(async(req,res)=>{
    await User.findByIdAndDelete(req.params.id)
    return res.json({status: "Success"})
})

//Server listening-----------------
app.listen(PORT,()=>console.log(`Server started at http://localhost:${PORT}`))