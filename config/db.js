const mongoose = require("mongoose");

async function connectToDb(){

    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to Mongo DB ...")
    } catch (error) {
        console.log("Connexion failed to Mongo DB!!",error)
    }

}

module.exports = connectToDb


    // mongoose
    // .connect(process.env.MONGO_URI)
    // .then(() => console.log("Connected to Mongo DB ..."))
    // .catch((error) => console.log("Connexion failed to Mongo DB!!",error));