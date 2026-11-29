const express = require("express")
const contactRouter=require("./routes/contact.routes")
const cors = require("cors")
const app = express()
app.use(cors()) 
app.use(express.json())  
//  this function allow to connect or access data from backend to frontend

// save data in database
app.use('/api/contact',contactRouter)






module.exports=app