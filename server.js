const express=require("express");//import express library
const app=express();//creates express application
const cors = require("cors");//imports cors

app.use(express.json());//middleware that tells express to parse text as json
app.use(cors());//allows frontend to talk to backend

// app.get("/",(req,res)=>{//defines get route at "/"
//     res.send("Server is running")
// })
const artistRoutes=require('./routes/artists');//load artists onto route file
const albumRoutes=require('./routes/albums');
const songRoutes=require('./routes/songs');

app.use('/artists',artistRoutes);
app.use('/albums',albumRoutes);
app.use('/songs',songRoutes);




app.listen(5000,()=>{//starts the server on port 3000
    console.log("Server running on port 5000");
});