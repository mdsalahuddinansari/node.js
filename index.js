const express = require("express");
const app = express();
const mongoose = require("mongoose");
const { Product } = require("./model/Products");
const userrouter =require("./route/User")

app.use(express.json())

// MongoDB connection string
const uri = "mongodb://127.0.0.1:27017/mydatabase";

// Options for mongoose connection
const options = {
  useNewUrlParser: true,
  useUnifiedTopology: true,  // Adding useUnifiedTopology for improved connection handling
};


mongoose.connect(uri, options)
  .then(() => {
    console.log("MongoDB Connected successfully");
  })
  .catch((err) => {
    console.error("MongoDB connection error: ", err);
  });

// Optional: Handling additional connection events
const db = mongoose.connection;
db.on('error', (error) => console.error('Connection error:', error));
db.once('open', () => console.log('Connected to the database'));


app.use("/auth",userrouter.router)

////////////CRUD OPERATION////////////
app.get("/", (req, res)=> {
    res.send("hello");
  });



  

  app.patch("/user/:id",)
  
app.listen(8080, () => {
  console.log("server started");
});
