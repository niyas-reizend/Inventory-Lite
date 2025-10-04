import { Router } from "express";
import { handleRegisterUser, login } from "../controllers/authUser.controller";
import express from "express";

const userRouter = express.Router();

userRouter.post('/register',handleRegisterUser);
userRouter.post('/login',login);

export default userRouter;

