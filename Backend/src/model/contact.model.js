const mongoose = require("mongoose")

const contactSchema= new mongoose.Schema({
    userName:String,
    email:String,
    userContact:String,
    budget:String,
    aboutProject:String
})

const Contact=mongoose.model("Contact",contactSchema);
module.exports= Contact