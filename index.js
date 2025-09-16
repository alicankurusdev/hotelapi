"use strict"
/* -------------------------------------------------------------------------- */
/*                                  HOTEL API                                 */
/* -------------------------------------------------------------------------- */
const express = require("express");
const app = express();


require("dotenv").config()
const PORT=process.env.PORT || 8000;


const { dbConnection } = require("./dbconnection");
dbConnection()

app.use(express.json())

app.all("/",(req,res)=>{
    res.send({
        error:false,
        message:"welcome to our hotel api"
    })
})


//! routes

app.use("/users",require("./src/routes/user"))
app.use("/reservations",require("./src/routes/reservation"))
app.use("/rooms",require("./src/routes/room"))

//!errorhandler

app.listen(PORT,()=>console.log("APP IS RUNNING"))
