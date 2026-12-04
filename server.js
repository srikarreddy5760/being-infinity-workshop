const express = require("express"); //import express module 

const app = express(); // create a instance of express application

const port =process.env.PORT || 3000; // Use the PORT environment variable if available, otherwise default to 3000
app.use(express.json()); //middleware to parse incoming JSON requests
app.use(express.static("frontend")); 

var users=[
{
    "id":1,
    "name":"rami",
    "gender":"male",
    "image":"john.png"
},
{

    "id":2,
    "name":"manaswini",
    "gender":"female",
    "image":"jane.jpeg"
}]

var nextId=3;

function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id===id){
            return i;
        }
    }
    return -1;
}

app.get("/api/users", function(req, res){
    return res.status(200).json(users);
})
    
app.get("/api/users/:id", function(req, res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index===-1){
        return res.status(404).json({
            message:"User not found with id: " + id
        });
    }
    return res.json(users[index]);
});

app.post("/api/users", function(req, res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({
            "message":"Name and gender are mandatory to create a new user"
        });
    }
    var newUser={
        "id":nextId++,
        "name":req.body.name,
        "gender":req.body.gender,
        "image":req.body.image,
    }
    users.push(newUser);
    return res.status(201).json(
        {
            "message": "new user is created",
            "createdUser": newUser
        }
    );
});

app.listen(port, function(){
    console.log("The Server is running on port : http://localhost:" + port);
}) // write the server to listen on the specified port and log a message when it starts