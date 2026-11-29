const express= require('express')
const contactController=require("../controller/contact.controller")
const router=express.Router()

router.post("/contacts",contactController.contactInfo)


module.exports=router