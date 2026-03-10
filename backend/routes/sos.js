const express = require("express");
const router = express.Router();
const SOS = require("../models/SOS");

router.post("/", async (req,res)=>{
try{

const newSOS = new SOS(req.body);

await newSOS.save();

res.json({message:"SOS Sent Successfully"});

}catch(err){

res.status(500).json({error:err.message});

}
});

router.get("/", async (req,res)=>{

const data = await SOS.find();

res.json(data);

});

module.exports = router;