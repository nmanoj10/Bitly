const { registerService, loginService } = require("../services/auth.service")



const registerUser = async (req, res) => {
   try {
      const data = await registerService(req.body);


      res.cookie("token", data.token,
         {
            httpOnly: true,
            secure: false,//https
            maxAge: 7 * 24 * 60 * 60 * 1000 //total number of milliseconds in a week.
         });

      res.status(201).json(
         {
            success: true,
            message: "User registered successfully",
            user : data.user
         });

   }
   catch (error) {
      res.status(500).json({
         success: false,
         message: error.message
      });
   }
}



const loginUser = async (req, res)=>{

   try {
      const data = await loginService(req.body);

      res.cookie("token", data.token) 

      res.status(200).json({
         success: true,
         message: "user logged in successfully"
      })


   }
   catch (error) {
      res.status(500).json({
         success: false,
         message: error.message
      })
   }

}


const logout = async (req,res)=>{
   try{
      res.clearCookie("token");
      res.status(200).json({
         success : true,
         message : "logout successful"
      })

   }
   catch(error)
   {
      res.status(500).json({
         success : false,
         message : error.message
      });
   }
}


module.exports = 
{
   registerUser,
   loginUser,
   logoutUser: logout
}