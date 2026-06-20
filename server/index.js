const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/fruitsdb")
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.error("MongoDB Connection Error:", err);
    });

const Fruit = mongoose.model(
    "Fruit",
    { name: String },
    "fruits"
);

// Get all fruits
app.get("/fruitlist", async (req, res) => {
    Furit.find().then(function (retdata){
        console.log(retdata);
        res.send(retdata);
    }) 
});

// Add fruit
app.post("/fruits", async (req, res) => {
   var newfruit= req.body.name
   const newFruit= new Fruit(
    {
        name:newfruit
    }
   )
   await newFruit.save();
   res.send(newFruit);
});

app.listen(5000, () => {
    console.log("Server started on port 5000");
});