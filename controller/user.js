const user = require("../models/users")
const users = require("../models/users")
const bcrypt = require("bcrypt")
postData=async(req,res)=>{
    try {
        const {name,email,password} = req.body
        const hash_pass = await bcrypt.hash(password,5)
        const posting = await users.create({
             name:name,email:email,password:hash_pass
        })
        res.json("info added")
    } catch (error) {
       res.status(400).json(error)
    }
}

module.exports  = postData