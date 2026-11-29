const mongoose  = require("mongoose")

async function ConnectDb() {

    await mongoose.connect(process.env.MONGO_key)
    console.log("Database connected")
    
}

module.exports= ConnectDb