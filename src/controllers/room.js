"use strict";
/* -------------------------------------------------------------------------- */
/*                                  HOTEL API                                 */
/* -------------------------------------------------------------------------- */

const Room = require("../models/room")

module.exports ={


list:async(req,res)=>{

const result = await Room.find()

res.status(200).send({
    error:false,
    result
})

},
create:async(req,res)=>{

const result = await Room.create(req.body)

res.status(200).send({
    error:false,
    result,
    message:"Room created"
})

},
update:async(req,res)=>{

const result = await Room.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})

res.status(200).send({
    error:false,
    result,
    message:"Room updated"
})

},
dlt:async(req,res)=>{

const result = await Room.deleteOne({_id:req.params.id})

res.sendStatus(204)

}





}