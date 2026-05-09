const express = require("express");
const app = express();
const path = require("path");


app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,'public')));
// app.use(express.static(iski jagah pura path ayega);

app.set("view engine","ejs");

app.get("/",function(req,res){
        res.render("index");
});

app.get("/profile/:username",function(req,res){
    // res.send("index");
    // res.send(req.params.username);
    res.send(`welcome , ${req.params.username}`);
});

app.get("/profile/:username/:age",function(req,res){
    // res.send("index");
    // res.send("chal raha hai");
    // res.send(req.params);
    res.send(`welcome , ${req.params.username} of age ${req.params.age}`);
});
    
    
app.listen(3000 , function(){
        console.log("Server start at port 3000");
    })



    // const path = require("path");
    // console.log(Path.join(__dirname , "public"));
    // console.log(__dirname + "/public");