const express  = require('express')
const routes = express.Router()
const authRoutes = require('./authRoutes.js')
const postRoutes = require('./postRoutes.js')


routes.use('/auth' , authRoutes)
routes.use('/post' , postRoutes)


module.exports = routes