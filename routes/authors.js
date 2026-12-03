const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler")
const {Author,ValidateCreateAuthor,ValidateUpdateAuthor} = require("../models/Authors") 
const {verifyTokenAndAdmin} = require("../middlewares/verifyToken")

const authors = [
    {
        id:1,
        FirstName:"Ahmed",
        LastName:"Khaled",
        Nationality:"Egypt"
    },
    {
        id:2,
        FirstName:"Nagiub",
        LastName:"Mahfouz",
        Nationality:"Egypt"
    },
    {
        id:3,
        FirstName:"Mohammed",
        LastName:"Hesham",
        Nationality:"Egypt"
    }
]

/**
 * @description get all authors
 * @route /api/authors
 * @method get
 * @access public
 */
router.get("/", asyncHandler(
    async (req,res)=>{
        //const authorList = await Author.find().sort({FirstName:1}).select("FirstName LastName -_id")

        const{pageNumber} = req.query;
        const authorsPerPage = 2;
        const authorList = await Author.find().skip((pageNumber - 1) * authorsPerPage).limit(authorsPerPage)

        res.status(200).json(authorList);
}
));


/**
 * @description get authors by id
 * @route /api/authors/:id
 * @method get
 * @access public
 */
router.get("/:id",asyncHandler(
    async (req,res)=>{

        const author = await Author.findById(req.params.id);
        if(author){
            res.status(200).json(author);
        }
        else{
            res.status(404).json({message:"author not found"});
        }
    }
));

/**
 * @description get authors by id
 * @route /api/authors/:id
 * @method get
 * @access public
 */
router.get("/:id",(req,res)=>{
    const author = authors.find(a => a.id === parseInt(req.params.id));
    if(author){
        res.status(200).json(author);
    }
    else{
        res.status(404).json({message:"author not found"});
    }
});

/**
 * @description create new Author
 * @route /api/authors/
 * @method post
 * @access private (only admin)
 */
router.post("/",verifyTokenAndAdmin,asyncHandler(
    async (req,res)=>{
        const {error} = ValidateCreateAuthor(req.body);
        if(error){
            res.status(400).json({message:error.details[0].message})
        }
        
            const author = new Author(
                {
                    FirstName:req.body.FirstName,
                    LastName:req.body.LastName,
                    Nationality:req.body.Nationality,
                    image: req.body.image
                }
            )
            const result =  await author.save()
            res.status(201).json(result);
    }
));



/**
 * @description Update author by id
 * @route /api/authors/:id
 * @method PUT
 * @access private (only admin)
 */
router.put("/:id",verifyTokenAndAdmin,async (req,res)=>{
    const {error} = ValidateUpdateAuthor(req.body);
    if(error){
        res.status(400).json({message:error.details[0].message})
    }
    try {
        
    const author = await Author.findByIdAndUpdate(req.params.id,
        {
            $set:{
                FirstName:req.body.FirstName,
                LastName:req.body.LastName,
                Nationality: req.body.Nationality,
                image:req.body.image,

            }
        },{new:true , runValidators:true}
    );
    if (!author) {
        return res.status(404).json({ message: "Author not found" });
    }
    res.status(200).json(author)
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Something went wrong"});
    }
});

/**
 * @description delete author by id
 * @route /api/authors/:id
 * @method delete
 * @access public
 */
router.delete("/:id",verifyTokenAndAdmin,async (req,res)=>{
    
    try {
    const author = await Author.findById(req.params.id)
    if(author){
        await Author.findByIdAndDelete(req.params.id)
        res.status(200).json({message:"author deleted"});
    }
    else{
        res.status(404).json({message:"author not found"});
    }
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Something went wrong"});
    }
});





module.exports = router;