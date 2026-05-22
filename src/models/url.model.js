const mongoose = require('mongoose')

const urlSchema = new mongoose.Schema({
    originalUrl : {
        type : String,
        required : true,
        trim : true
    },
    shortCode : {
        type : String,
        required : true,
        trim : true
    },
    clicks : {
        type : Number,
        default : 0
    },
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    expriesAt :{
        type : Date,
        default : null
    }
},
{
    timestamps : true
})

const URL = mongoose.model("Url",urlSchema);

module.exports = URL;