require('dotenv').config()//too use env variables where ever we need  
const app = require("./src/app")
const connectToDB = require('./src/database/db')



connectToDB()

const port  = process.env.PORT || 3000
app.listen(port,()=>{
    console.log("server is running on port 3000")
})