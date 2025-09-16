"use strict";
/* -------------------------------------------------------------------------- */
/*                                  HOTEL API                                 */
/* -------------------------------------------------------------------------- */

const {
  mongoose: { Schema, model },
} = require("../../dbconnection");

const reservationSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
      index: true,
    },
    roomId: {
      type: Schema.Types.ObjectId,
      ref: "Room",
      required: true,
      unique: true,
    },
    arrivalDate: {
      type: Date,
      required: true,
    },
    departureDate: {
      type: Date, //!guestNumber fonksiyon
      required: true,
    },
    guestNumber: String,

    email: {
      type: String,
      trim: true,
      unique: true,
      validate: [
        (email) => /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email),
        "Please fill a valid email address.",
      ],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isAdmin: {
      type: Boolean,
      default: true,
    },
    night: {
      type: Number,
      default: function () {
        return this.departureDate - this.arrivalDate;
      }, // create
      transfrom: function () {
        return this.departureDate * this.arrivalDate;
      }, // update
    },
    amount: Number,
    totalPrice: {
      type: Number,
      default: function () {
        return this.night * this.price;
      },
      transfrom: function () {
        return this.night * this.price;
      }
    }
  },
  { collection: "reservations", timestamps: true }
);
module.exports = model("Reservation", reservationSchema);
