"use strict";
/* -------------------------------------------------------------------------- */
/*                                  HOTEL API                                 */
/* -------------------------------------------------------------------------- */

const User = require("../models/user")

module.exports ={


list:async(req,res)=>{

const result = await User.find()

res.status(200).send({
    error:false,
    result
})

},
create:async(req,res)=>{

const result = await User.create(req.body)

res.status(200).send({
    error:false,
    result,
    message:"user created"
})

},
update:async(req,res)=>{

const result = await User.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})

res.status(200).send({
    error:false,
    result,
    message:"user updated"
})

},
dlt:async(req,res)=>{

const result = await User.deleteOne({_id:req.params.id})

res.sendStatus(204)

}






















}