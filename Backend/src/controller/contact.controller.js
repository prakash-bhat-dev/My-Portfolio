const Contact = require("../model/contact.model")

async function contactInfo(req, res) {

    const result = req.body
    const data = await Contact.create({
        userName: result.userName,
        email: result.email,
        userContact: result.userContact,
        budget: result.budget,
        aboutProject: result.aboutProject

    })
    res.status(201).json({
        message: "data saved",
        data: data
    })

}


module.exports = { contactInfo }