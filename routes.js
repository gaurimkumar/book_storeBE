
const express = require('express')
const { registerController, loginUser, googleLogin } = require('./controllers/AuthController')
const multer = require('multer')
const multerConfig = require('./middlewares/multerMiddleware')
const { updateProfile, getAllUsers, deleteUser } = require('./controllers/userController')
const { addBook, getAllBooks, getSingleBook, getLimitedBooks, buyBook, getUserBoughtBooks, getBookStatus, deleteBook } = require('./controllers/bookController')
const jwtMiddleware = require('./middlewares/JWTMiddleware')
const jwtAdminMiddleware = require('./middlewares/JWTAdminMiddleware')

const routes = new express.Router()

routes.post('/register',registerController)

routes.post('/login',loginUser)

routes.post('/googleLogin',googleLogin)

routes.patch('/updateProfile', jwtMiddleware,multerConfig.single('profilePic'),updateProfile)

routes.post('/addBook',jwtMiddleware,multerConfig.array('uploadedImages'),addBook)

routes.get('/getAllBooks',jwtMiddleware,getAllBooks)

routes.get('/:id/getBook',jwtMiddleware,getSingleBook)

routes.get('/getLimitedBooks',getLimitedBooks)

routes.patch('/:id/buyBook',jwtMiddleware,buyBook)

routes.get('/getUserBoughtBooks',jwtMiddleware,getUserBoughtBooks)

routes.get('/getBookStatus',jwtMiddleware,getBookStatus)

routes.delete('/:id/deleteBook',jwtMiddleware,deleteBook)

routes.get('/getAllUsers',jwtAdminMiddleware,getAllUsers)
routes.delete('/"id/deleteUser',jwtAdminMiddleware,deleteUser)

module.exports = routes