const express = require("express");
const logger = require("./middlewares/logger")
const {NotFound,errorHandler} = require("./middlewares/errors")
require("dotenv").config();
const connectToDB = require("./config/db");
const path = require("path");
const helmet = require("helmet")
const cors = require("cors")



//connection to Database
connectToDB();

//Init app
const app = express();

// static folder
app.use(express.static(path.join(__dirname,"images")))

//apply middlewares
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(logger);

// Cors policy
app.use(cors())

// Helmet
app.use(helmet());

//set View engine
app.set('view engine','ejs');

//Routes
app.use("/api/books",require("./routes/books"));
app.use("/api/authors",require("./routes/authors"));
app.use("/api/auth",require("./routes/auth"));
app.use("/api/users",require("./routes/users"));
app.use("/api/upload",require("./routes/upload"));
app.use("/password",require("./routes/password"));



//Error handler middlewares

app.use(NotFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT,()=>{console.log(`this server is running in ${process.env.MODE_ENV} on port ${PORT}`)});

