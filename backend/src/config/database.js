const mongoose = require("mongoose")

// connect the dataBase
async function connectToDB(){
    try{
    await mongoose.connect(process.env.MONGO_URI)

    console.log("*************Connected to DataBase*****************")
}
catch (err){
    console.log(err)
}
}


module.exports = connectToDB