import {Request,Response} from "express";
import { registerUser } from "../service/authUser.service";
import dataSource from "../database/datasource";
import { User } from "../entities/User";
import { comparePasswords } from "../utils/hashPassword";
import { generateToken } from "../utils/generateToken";
import Joi from "joi";

// for creating a new user 
export const handleRegisterUser = async(req:Request,res:Response)=>{

    const {name,email,password} = req.body;

    const userSchema = Joi.object({
        name: Joi.string().min(3).max(30).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(4).required()
        });

    const { error } = userSchema.validate( {name, email, password });

    if (error) {
        return res.json({error:"Validation Failed"})  
    };

    const result = await registerUser(name,email,password);
    if(!result.success){
       return res.status(401).json({error:"Error in user Registration"})
    }

    return res.status(201).json({message:result.message})
}

// for login 

export const login = async(req:Request,res:Response)=>{
    const {email,password} = req.body;

    const userRepo = dataSource.getRepository(User);
    const user = await userRepo.findOne({where:{email}});

    if(!user) return res.status(400).json({error:"Invalid Email"})

    const isMatch = await comparePasswords(password,user.password)

    if(!isMatch) return res.status(400).json({error:"Invalid Password"})

    const token = generateToken({id:user.id})

    res.json({accesstoken:token})

}