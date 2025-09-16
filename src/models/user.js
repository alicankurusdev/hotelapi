"use strict";
/* -------------------------------------------------------------------------- */
/*                                  HOTEL API                                 */
/* -------------------------------------------------------------------------- */

const {
  mongoose: { Schema, model },
} = require("../../dbconnection");

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    password: {
      type: String,
      required: true, //!passwordencrypt eklenecek
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      unique: true,
      validate: [
        (email) => /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email),
        "Please fill a valid email address.",
      ],
    },
    isActive:{
        type:Boolean,
        default:true
    },
    isAdmin:{
        type:Boolean,
        default:true
    }
  },
  { collection: "users", timestamps: true }
);
module.exports= model("User",userSchema)