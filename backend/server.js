const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/disasterDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const sosRoutes = require("./routes/sos");

app.use("/api/sos", sosRoutes);

app.get("/", (req,res)=>{
res.send("Disaster App Server Running");
});

app.listen(5000,()=>{
console.log("Server running on port 5000");
});