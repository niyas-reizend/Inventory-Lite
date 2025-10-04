import dataSource from "../database/datasource";
import { Supplier } from "../entities/Supplier";

const supplierRepo = dataSource.getRepository(Supplier);


// for creating a new Supplier 
export const createSupplier= async(name:string,email:string,contact:string,address:string)=>{

    const supplier = await supplierRepo.findOne({where: {email}})
    if(supplier){
        return{success:false,message:"Supplier with this mail already exists"}
    }

    const newSupplier =  supplierRepo.create({name,email,contact,address});
    await supplierRepo.save(newSupplier);

    return{success:true,message:"New Supplier Added",newSupplier}

}

// for updating a supplier 
export const updateSupplier = async(id:number,name:string,email:string,contact:string,address:string)=>{
    
    const supplier = await supplierRepo.findOne({where:{id}})
    if(!supplier){
        return{success:false,message:"Supplier not Found"}
    }
    supplier.name = name;
    supplier.email = email;
    supplier.contact = contact;
    supplier.address = address;

    await supplierRepo.save(supplier);
    return{success:true,message:"Updation Successfull",supplier}

}

// for deleting a supplier 

export const deleteSupplier = async(id:number)=>{

    const found = await supplierRepo.findOne({where: {id}})

    if(!found){
        return{success:false,message:"Supplier Not Found"};
    }

    await supplierRepo.remove(found);
    return{success:true,message:"Supplier removed from the list"}

}

// for getting all the suppliers 

export const getAllSuppliers = async () => {
  return await supplierRepo.find({
    relations: ["products"], 
  });
};

