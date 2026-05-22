const bcrypt = require("bcrypt")
const User = require("../models/user.model")

const generateToken = require("../utils/generateToken")

const registerService = async (data) =>{
   const {
      username,
      email,
      password,
   } = data;

   const existingEmail = await User.findOne({
      email
   });

   if(existingEmail){
      throw new Error("email already exists") 
   }

   const existingUsername = await User.findOne({
      username
   });

   if(existingUsername){
      throw new Error("username already exists") 
   }
   

   const hashedPassword = await bcrypt.hash(
      password,
      10
   );


   const newUser = await User.create({
      username,
      email,
      password : hashedPassword
   })


   const token = generateToken(newUser._id);

   return {
      user: newUser,
      token
   };
}




const loginService = async (data)=>{
   const {
      email,
      password
   }  = data ;


   const foundUser = await User.findOne({
      email
   }).select("+password");

   if(!foundUser)
   {
      throw new Error ("user not found")
   }

   const isMatch = await bcrypt.compare(
      password,
      foundUser.password
   );

   if(!isMatch)
   {
      throw new Error ("Invalid credentials")
   }

   const token = await generateToken(foundUser._id);

   return {
      user: foundUser,
      token
   }


}


module.exports = {
   registerService,
   loginService
}