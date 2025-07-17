const User = require('../models/User.js')
const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')
dotenv.config()


const verifytoken = async function(req,res,next){
    try{
        
        const token = req.headers.authorization?.split(' ')[1]                
        if(!token){
            return res.status(500).json({message:"token not found"})
        }            
        const decode = jwt.verify(token, process.env.SECRET_KEY)        
        req.user = decode
        next();

    }
    catch(error){
        console.log(error)
        return res.status(500).json({error:"Internal server error"})
    }
}

module.exports = verifytoken