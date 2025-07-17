const mongoose = require('mongoose')
const bcrypt  = require('bcrypt')


const userSchema  = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    profilePic:{
        type:String,        
    }
})
userSchema.pre("save" , async function(next){
    if(!this.isModified('password')){
        return next();
    }
    const saltRounds = 10
    const hashedPassword = await bcrypt.hash(this.password,saltRounds )
    this.password = hashedPassword
    next()
})

const User = mongoose.model("User" , userSchema)
module.exports = User