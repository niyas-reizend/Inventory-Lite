import {Request,Response} from "express";
import { createSupplier, deleteSupplier, getAllSuppliers, updateSupplier } from "../service/supplier.service";


// for adding a new supplier 
export const handleCreateSupplier = async(req:Request,res:Response)=>{

    const {name,email,contact,address}= req.body
    try{
        const supplier = await createSupplier(name,email,contact,address);

        if(!supplier.success){
            return res.status(400).json({error:supplier.message})
        }
        res.status(201).json({message:supplier.message,Supplier:supplier.newSupplier})
    }
    catch(err){
        return res.status(500).json({error:"Internal Server Error",err})
    }
}

// for editing a supplier 
export const handleUpdateSupplier = async(req:Request,res:Response)=>{
    const {id}= req.params;
    const {name,email,contact,address} = req.body;
    try{
        const updated = await updateSupplier(Number(id),name,email,contact,address);

        if(!updated.success){
            return res.status(400).json({error:updated.message});
        }
        return res.status(201).json({message:updated.message,data:updated.supplier})

    }
    catch(err){
        return res.status(500).json({error:"Internal Server Error",err})

    }
}

// for deleting a supplier 
export const handleDeleteSupplier = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const result = await deleteSupplier(id);
    if(!result.success){
        return res.status(400).json({message:result.message})
    }
    return res.status(200).json({message:result.message})
  } catch (err:any) {
    console.error("Delete Error:", err);
    return res.status(404).json({ error: err.message || "Failed to delete supplier" });
  }
};

// for getting all the suppliers 

export const handleGetAllSuppliers = async (req: Request, res: Response) => {
  try {
    const suppliers = await getAllSuppliers();
    res.json(suppliers);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch suppliers" });
  }
};