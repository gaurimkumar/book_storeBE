const jwt= require('jsonwebtoken')

const jwtMiddleware=async (req,res,next)=>{
try {
    
    let token = req.headers.authorization.split(" ")[1]
    // split to extract token form bearer token
   
    if(token){

        let decoded=jwt.verify(token,process.env.jwtSecret)

        if(decoded){
            req.userMail=decoded.email
            next()
        }else{
            res.status(403).json({message:'Invalid token, Login again'})
        }

    }else{
        res.status(401).json({message:'token missing, login again and try'})
    }

    // data is transfered from fe to be through restApi which contatin req & res, req sends token through headers , authorization key in the header transfers the token
} catch (error) {
    console.log(error)
    res.status(500).json({message:'Something went wrong while validating token'})
    
}
}

module.exports=jwtMiddleware
// In express.js, next() is a callback function that passes control from the current middleware to the next middleware or route handler in the stack.