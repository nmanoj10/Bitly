const  express =  require("express")

const authRouter = express.Router();


const {
   registerUser,
   loginUser,
   logoutUser
} = require("../controllers/auth.controller")


//@route /api/auth/register
//@description registering user for the first time users
authRouter.post("/register",registerUser);


//@route /api/auth/login
//@description login
authRouter.post("/login",loginUser);

//@route /api/auth/logout
//@description logout 
authRouter.post("/logout",logoutUser);


module.exports = authRouter;