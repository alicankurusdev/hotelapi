"use strict";
/* -------------------------------------------------------------------------- */
/*                                  HOTEL API                                 */
/* -------------------------------------------------------------------------- */

const mongoose = require("mongoose");

const dbConnection = () => {
  mongoose
    .connect(process.env.MONGODB)
    .then(() => console.log("DB CONECTEd"))
    .catch((err) => console.log("DB NOT CONNECTED", err));
};

module.exports = { mongoose, dbConnection };
