const stripe = require('stripe')(process.env.stripeSecret)
const bookModel = require("../models/bookModel");

exports.addBook = async (req, res) => {
  try {
    let {
      title,
      author,
      noOfPages,
      imgURL,
      price,
      discountedPrice,
      abstract,
      publisher,
      language,
      ISBN,
      category,
    } = req.body;

    let uploadedImages = [];

    req.files.forEach((eachFile) => {
      uploadedImages.push(eachFile.filename);
    });

    let sellerMail = req.userMail;

    let newBook = new bookModel({
      title,
      author,
      noOfPages,
      imgURL,
      price,
      discountedPrice,
      abstract,
      publisher,
      language,
      ISBN,
      category,
      uploadedImages,
      sellerMail,
    });

    await newBook.save();

    res.status(201).json({ message: "Successfully saved", newBook });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    let userMail = req.userMail;

    let allBooks = await bookModel.find({ sellerMail: { $ne: userMail } });

    res.status(200).json(allBooks);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in the server" });
  }
};

exports.getSingleBook = async(req,res)=>{
    try {
        let {id} = req.params
        let bookData = await bookModel.findById(id)
        res.status(200).json(bookData)
    } catch (error) {
        console.log(error)
        res.status(500).json({message:'Something went wrong in the server'})
    }
}

exports.getLimitedBooks =async(req,res)=>{
    try {
        let books= await bookModel.find().limit(3)
        res.status(200).json(books)
    } catch (error) {
        console.log(error)
        res.status(500).json({message:"Something wentwrong in the server"})
    }
}

exports.buyBook = async(req,res)=>{
    try {

        let {id} = req.params
        let buyerMail = req.userMail

        let bookData = await bookModel.findById(id)

          let amount = bookData.discountedPrice > 0
            ? bookData.discountedPrice
            : bookData.price;

              let session = await stripe.checkout.sessions.create({
            allowed_payment_method_types: ["card"],

            line_items: [
                {
                    price_data: {
                        currency: "inr",
                        product_data: {
                            name: bookData.title,
                            description: bookData.author,
                            images: [bookData.imgURL]
                        },
                        unit_amount: Math.round(amount * 100)
                    },
                    quantity: 1
                }
            ],

            mode: "payment",

            success_url: "https://book-store-ll69k8jtk-gaurimkumar.vercel.app/payment-success",
            
            cancel_url: "https://book-store-ll69k8jtk-gaurimkumar.vercel.app/payment-cancel"
        });


        let updatedBook = await bookModel.findByIdAndUpdate(id,{ buyerMail})
        
        res.status(200).json({updatedBook, session})

    } catch (error) {
        console.log(error)
        res.status(500).json({message:'Something went wrong in the server'})
    }
}

exports.getUserBoughtBooks=async(req,res)=>{
  try {
    
    let buyerMail=req.userMail

    let books=await bookModel.find({buyerMail})
    res.status(200).json(books)
  } catch (error) {
    console.log(error)
     res.status(500).json({message:'Something went wrong in the server'})
  }
}

exports.getBookStatus=async(req,res)=>{
  try {
    
    let sellerMail=req.userMail

    let books=await bookModel.find({sellerMail})
    res.status(200).json(books)

    let
  } catch (error) {
    console.log(error)
     res.status(500).json({message:'Something went wrong in the server'})
  }
}

exports.deleteBook=async(req,res)=>{
  try {
    
    let {id}=req.params

    let deletedBook= await bookModel.findByIdAndDelete(id)

     res.status(200).json({message:'Successfully deleted'})

  } catch (error) {
     console.log(error)
     res.status(500).json({message:'Something went wrong in the server'})
  }
}