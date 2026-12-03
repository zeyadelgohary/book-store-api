const asyncHandler = require("express-async-handler")
const {Book,ValidateCreateBook,ValidateUpdateBook} = require("../models/Books")

/**
 * @desc get all books
 * @route /api/books
 * @method get
 * @access public
 */
const getAllBooks = asyncHandler(
    // Comparison operaters query
    // $eq (equal)
    // $ne (not equal)
    // $lt (less than)
    // $lte (less than or equal)
    // $gt (greater than)
    // $gte (greater than or equal)
    // $in (value matches any value in array)
    // $nin (value not matches any value in array)
    
    async (req,res)=>{
        //console.log(req.query)
        const {minPrice,maxPrice} = req.query;
        if(minPrice && maxPrice){
            const books = await Book.find({price: {$gte:minPrice,$lte:maxPrice}})
            .populate("author",["_id","FirstName","LastName"]);
            res.status(200).json(books);
        } else{
            const books = await Book.find()
            .populate("author",["_id","FirstName","LastName"]);
            res.status(200).json(books);
        }

    }
)


/**
 * @desc get all books by id
 * @route /api/books/:id
 * @method get
 * @access public
 */
const getBookById = asyncHandler(
    async (req,res)=>{
        const book = await Book.findById(req.params.id).populate("author");;
        if(book){
            res.status(200).json(book);
        }
        else{
            res.status(404).json({message:"book not found"});
        }
    }
)

/**
 * @desc create new book
 * @route /api/books
 * @method POST
 * @access private (only admin)
 */
const createBook = asyncHandler(
    async (req,res)=>{

        const {error} = ValidateCreateBook(req.body);
        if(error){
            return res.status(400).json({message:error.details[0].message})
        }
    
        const book = new Book(
            {
                title: req.body.title,
                author: req.body.author,
                price: req.body.price,
                description:req.body.description,
                cover: req.body.cover
            }
        )
        const result = await book.save();
        res.status(201).json(result); // 201 created succesfully
    
    
    }
)

/**
 * @desc update book by id
 * @route /api/books/:id
 * @method PUT
 * @access private (only admin)
 */
const updateBook = asyncHandler(
    async (req,res)=>{

        const {error} = ValidateUpdateBook(req.body);
        if(error){
            return res.status(400).json({message:error.details[0].message})
        }
        const updatedBook = await Book.findByIdAndUpdate(req.params.id,{
            $set:{
                title: req.body.title,
                author: req.body.author,
                price: req.body.price,
                description:req.body.description,
                cover: req.body.cover
            }
        },{new:true,runValidators:true});
        
        if(!updatedBook){
            return res.status(404).json({ message: "Book not found" });
        }
        res.status(200).json(updatedBook)
    }
)


/**
 * @desc delete book by id
 * @route /api/books/:id
 * @method delete
 * @access private (only admin)
 */
const deleteBookById = asyncHandler(
    async (req,res)=>{
        const book = await Book.findById(req.params.id);
        if(book){
            await Book.findByIdAndDelete(req.params.id);
            res.status(200).json({message:"book has been deleted"});
        }
        else{
            res.status(404).json({message:"book not found"});
    
        }
    
    }
)

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBookById
}