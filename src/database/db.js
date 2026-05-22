const mongoose = require("mongoose")

async function connectToDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("connected to database")
    })
    .catch((error)=>{
        console.log("database connection error:", error)
    })
}  


module.exports = connectToDB