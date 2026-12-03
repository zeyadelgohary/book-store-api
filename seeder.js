const {Book} = require("./models/Books");
const {Author} = require("./models/Authors");
const{books,authors} = require("./data");
const connectToDB = require("./config/db");
require("dotenv").config();


//connect to database
connectToDB();


//import books (seeding)
const importBooks = async ()=>{
    try {
        await Book.insertMany(books);
        console.log("books imported");
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

//delete books
const deleteBooks = async ()=>{
    try {
        await Book.deleteMany();
        console.log("books deleted");
    } catch (error) {
        console.log(error);
        process.exit(1); // exit with parameter 1 disconnect the file from the database
    }
}

//import authors (seeding)
const importAuthors = async ()=>{
    try {
        await Author.insertMany(authors);
        console.log("authors imported");
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

if(process.argv[2]==="-import"){
    importBooks()
}
else if(process.argv[2]==="-remove"){
    deleteBooks()
}
else if(process.argv[2]==="-import-authors"){
    importAuthors()
}
