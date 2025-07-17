const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
    title:{
        type:String,
    },
    image:{
        type:String,        
    },
    likes:{
        type:Number,
        default:0
    },
    comments:[{
        user:{type:mongoose.Schema.Types.ObjectId},
        text:{type:String},
        createdAt:{type:Date, default:Date.now}
    }],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'        
    }
})



const Post = mongoose.model("Post" , postSchema)
module.exports = Post