import jwt from 'jsonwebtoken';
import * as dotenv from "dotenv";
dotenv.config();

export const generateToken = (payload:object)=>{
    return jwt.sign(payload,process.env.ACCESS_TOKEN_SECRET!,{expiresIn:'1d'})

}