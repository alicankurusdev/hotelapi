"use strict";
/* -------------------------------------------------------------------------- */
/*                                  HOTEL API                                 */
/* -------------------------------------------------------------------------- */

const Reservation = require("../models/reservation")

module.exports ={


list:async(req,res)=>{

const result = await Reservation.find()

res.status(200).send({
    error:false,
    result
})

},
create:async(req,res)=>{

const result = await Reservation.create(req.body)

res.status(200).send({
    error:false,
    result,
    message:"Reservation created"
})

},
update:async(req,res)=>{

const result = await Reservation.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true})

res.status(200).send({
    error:false,
    result,
    message:"Reservation updated"
})

},
dlt:async(req,res)=>{

const result = await Reservation.deleteOne({_id:req.params.id})

res.sendStatus(204)

}







}