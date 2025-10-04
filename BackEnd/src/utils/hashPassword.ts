import bcrypt from "bcrypt";

export const hashPassword = async(password:string)=>{
    return bcrypt.hash(password,10);
};
export const comparePasswords = (password:string,hashed:string)=>{
    return bcrypt.compare(password,hashed)
};