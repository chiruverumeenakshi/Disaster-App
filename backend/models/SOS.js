const mongoose = require("mongoose");

const SOSSchema = new mongoose.Schema({
 name: String,
 latitude: Number,
 longitude: Number,
 message: String,
 createdAt: {
   type: Date,
   default: Date.now
 }
});

module.exports = mongoose.model("SOS", SOSSchema);