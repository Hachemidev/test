const express = require("express");
const logger = require("./middelwares/logger")
const {notFound,errorHandler} = require("./middelwares/error")
const connectToDb = require("./config/db");

require("dotenv").config();

// init app
const app = express();

// Connexion database
connectToDb();

//apply middelware
app.use(express.json());
app.use(logger)

// Router
app.use("/api/books", require("./routes/books"));
app.use("/api/authors", require("./routes/authors"));
app.use("/api/auth", require("./routes/auth"));
app.use("/api/users", require("./routes/users"));

// Error midellware Handler
app.use(notFound)
app.use(errorHandler)

// run server
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Server running on mode ${process.env.ENV} in Port : ${PORT}`);
});
