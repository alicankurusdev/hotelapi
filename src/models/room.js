"use strict";
/* -------------------------------------------------------------------------- */
/*                                  HOTEL API                                 */
/* -------------------------------------------------------------------------- */

const {
  mongoose: { Schema, model },
} = require("../../dbconnection");

const bedType = {
  Single: "Single",
  Double: "Double",
  Family: "Family",
};
const roomSchema = new Schema(
  {
    roomNumber: {
      type: Number,
      unique: true,
      required: true,
    },

    image: String,

    arrivalDate: {
      type: Date,
      required: true,
    },
    bedType: {
      type: String,
      enum: Object.values(bedType),
      default: "Single",
    },
    guestNumber: String,
    price:Number,
  },
  { collection: "rooms", timestamps: true }
);
module.exports = model("Room", roomSchema);
