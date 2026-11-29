const mongoose  = require("mongoose")

async function ConnectDb() {

    await mongoose.connect(process.env.MONGO_KEY)
    console.log("Database connected")
    
}

module.exports= ConnectDb