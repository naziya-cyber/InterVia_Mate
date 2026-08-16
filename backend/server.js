require("dotenv").config() // calling the method
const app = require("./src/app")
const connectToDB = require("./src/config/database")  // requier the dataBase function 




connectToDB()

app.listen(3000,()=>{
    console.log("*************server is runing on port 3000************")
})