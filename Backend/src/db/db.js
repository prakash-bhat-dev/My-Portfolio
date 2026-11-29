const mongoose  = require("mongoose")

async function ConnectDb() {

    await mongoose.connect("mongodb+srv://prakash:KsdpT2WXdQVoTqQs@contacts.q7lxmex.mongodb.net/contactInfo")
    console.log("Database connected")
    
}

module.exports= ConnectDb