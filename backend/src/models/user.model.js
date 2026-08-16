const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        unique: [true, "username already taken or exist"],
        required: true,
    },
    email:{
        type:String,
        unique:[true, "account already exist with this email address"],
        required: true
    },
    password: {
        type:String,
        required: true
    }
})

const userModel = mongoose.model("user", userSchema)

module.exports = userModel