const express = require("express");
const logger = require("./middlewares/logger")
const {NotFound,errorHandler} = require("./middlewares/errors")
require("dotenv").config();
const connectToDB = require("./config/db");


//connection to Database
connectToDB();

//Init app
const app = express();

//apply middlewares
app.use(express.json());

app.use(logger)

//Routes
app.use("/api/books",require("./routes/books"));
app.use("/api/authors",require("./routes/authors"));
app.use("/api/auth",require("./routes/auth"));
app.use("/api/users",require("./routes/users"));


//Error handler middlewares

app.use(NotFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{console.log(`this server is running in ${process.env.MODE_ENV} on port ${PORT}`)});

