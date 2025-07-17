const express = require('express')
const postRoutes = express.Router()
const {addpost ,addcomments ,addlike} = require('../controllers/postControllers.js')
const multer = require('multer')
const verifytoken = require('../middlware/verifytoken.js')
const upload = multer({dest:'uploads/'})


postRoutes.post('/addpost' , verifytoken ,upload.single('image'), addpost )
postRoutes.post('/:postId/comments' , verifytoken,  addcomments )
postRoutes.post('/:postId/like' , verifytoken,  addlike )


module.exports = postRoutes