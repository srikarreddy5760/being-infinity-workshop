const express = require("express"); //import express module 

const app = express(); // create a instance of express application

const port =process.env.PORT || 3000; // Use the PORT environment variable if available, otherwise default to 3000

app.use(express.static("frontend")); 

app.listen(port, function(){
    console.log("The Server is running on port : http://localhost:" + port);
}) // write the server to listen on the specified port and log a message when it starts