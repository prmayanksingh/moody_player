const mongoose = require("mongoose");

function connectToDB() {
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => console.log("connected to db"))
    .catch((err) => {
      console.log("error connecting to the DB", err);
    });
}

module.exports = connectToDB;
