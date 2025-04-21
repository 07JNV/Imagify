import express from 'express'
import {registerUser , loginUser, paymentRazorpay, verifyRazorpay} from '../controller/userController.js'
import { userCredits } from '../controller/userController.js';
import userAuth from '../config/middlewares/auth.js';


const userRouter = express.Router();

userRouter.post('/register' , registerUser)
userRouter.post('/login' , loginUser)
userRouter.get('/credits' ,userAuth, userCredits)
userRouter.post('/pay-razor' ,userAuth, paymentRazorpay)
userRouter.post('/verify-razor' ,verifyRazorpay)


export default userRouter