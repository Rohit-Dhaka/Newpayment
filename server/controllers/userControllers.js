const User = require('../models/User.js')
const dotenv = require('dotenv')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
dotenv.config();

async function signup(req,res){
    try{

        const {name, email, password} = req.body;
        
        const isExists = await User.findOne({email})
        if(isExists){
            return res.status(404).json({message:"User already exists"})
        }
        const newuser = await User.create({name, email, password})        
        return res.status(200).json({message:"User Signup successfully" ,newuser})
    }
    catch(error){
        return res.status(500).json({error:"Internal server error"})
    }
}

async function login(req,res){
    try{
        const {email, password}= req.body;
        
        const user = await User.findOne({email})
        if(!user){
            return res.status(404).json({message:"Invalide email"})
        }
        const isPassword = await bcrypt.compare(password , user.password)
        if(!isPassword){
            return res.status(404).json({message:"Password wrong"})
        }
        const token = jwt.sign({
            _id:user._id,
            email:user.email
        },process.env.SECRET_KEY , {expiresIn:'5d'})                
        return res.status(200).json({message:"User Login successfully" ,token})
    }
    catch(error){
        return res.status(500).json({error:"Internal server error"})
    }
}

module.exports = {signup ,login}