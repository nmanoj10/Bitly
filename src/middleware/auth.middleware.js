const jwt = require('jsonwebtoken')

const User = require("../models/user.model")

const authMiddleware = async (req,res,next)=>
{
   try{
      const token = req.cookies.token;

      if(!token)
      {
         return res.status(401).json({
            success : false,
            message : "unauthorized"
         })
      }

      const decoded = jwt.verify(
         token,
         process.env.JWT_SECRET
      );

      const foundUser = await User.findById(decoded.id);

      if(!foundUser)
      {
         return res.status(401).json({
            success : false,
            message : "user not found"
         });
      }

      req.user = foundUser;

      next();


   }
   catch(error)
   {
      res.status(401).json({
         success : false,
         message : "Invalid token"
      })
   }
}


module.exports = authMiddleware;