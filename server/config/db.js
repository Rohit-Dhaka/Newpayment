const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()


const ConnectDb = async function(next){
    try{
        mongoose.connect(process.env.URL).then(() =>{
            console.log("App connect to database")
        })
    }
    catch(error){
        console.log(error)
        return res.status(500).json({error:"Internal server error"})
    }
}

module.exports = ConnectDb