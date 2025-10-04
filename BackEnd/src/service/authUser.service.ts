import dataSource from "../database/datasource";
import { User } from "../entities/User";
import { hashPassword } from "../utils/hashPassword";


export const registerUser = async(name:string,email:string,password:string)=>{

    const userRepo = dataSource.getRepository(User);
    const hashedPassword = await hashPassword(password);

    const user = userRepo.create({name,email,password:hashedPassword});
    await userRepo.save(user);
    return {success:true,message:"User registered"}

}
