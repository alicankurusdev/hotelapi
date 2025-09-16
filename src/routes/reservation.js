"use strict";
/* -------------------------------------------------------------------------- */
/*                                  HOTEL API                                 */
/* -------------------------------------------------------------------------- */
const router=require("express").Router()

const {list,create,update,dlt}=require("../controllers/reservation")


router.route("/").get(list).post(create)
router.route("/:id").put(update).delete(dlt)

module.exports=router