const Post = require("../models/Post.js");
const cloudinary = require("../config/cloudinary.js");
const fs = require("fs");

async function addpost(req, res) {
  try {
    const { title } = req.body;

    const reslutes = await cloudinary.uploader.upload(req.file.path);
    fs.unlinkSync(req.file.path);

    const newpost = await Post.create({
      title,
      image: reslutes.secure_url,
      userId: req.user._id,
    });

    return res
      .status(201)
      .json({ message: "Post create successfully", newpost });
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function addcomments(req, res) {
  try {
    const { postId } = req.params;
    const { text } = req.body;
    const userId = req.user._id;
    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    const comment = { text, userId, createdAt: new Date(),};
    post.comments.push(comment);
    await post.save();
    return res.status(201).json({ message: "Post commented successfully", post });
  } catch (error) {
    console.error("Error in addcomments:", error.message);
    return res.status(500).json({ error: "Internal server error" });
  }
}

async function addlike (req,res){
    try{
        const {postId} = req.params;
        const userId = req.user._id;
        const likes = req.body
        console.log(likes)
        console.log(userId)
        console.log(postId)


        const post = await Post.findById(postId);
        if(!post){
            return rse.status(404).json({message:"Post not found"})
        }
        
        post.likes += 1
        await post.save();


        return res.status(200).json({message:"Post like succesfully"})
    }
    catch(error){
        console.log(error)
        return res.status(500).json({ error: "Internal server error" });
        
    }
}

module.exports = { addpost, addcomments , addlike };
