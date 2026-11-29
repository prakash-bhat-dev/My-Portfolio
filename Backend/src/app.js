const express = require("express")
const Contact = require("./model/contact.model")
const cors = require("cors")
const app = express()
app.use(cors()) 
app.use(express.json())  
//  this function allow to connect or access data from backend to frontend

// save data in database
app.post("/contact", async (req,res)=>{
  const result = req.body
  const data= await Contact.create({
     userName:result.userName,
    email:result.email,
    userContact:result.userContact,
    budget:result.budget,
    aboutProject:result.aboutProject

  })
    res.status(201).json({
        message:"data saved",
        data:data
    })
})

// fetch data from database

app.get("/contact", async(req,res)=>{
  const data= await Contact.find()
  res.status(201).json({
    message:"data fetched",
    data:data
  })
})


module.exports=app