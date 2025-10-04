import express, { Router } from "express";
import { handleCreateSupplier, handleDeleteSupplier, handleGetAllSuppliers, handleUpdateSupplier } from "../controllers/supplier.controller";
import { authenticate } from "../middleware/authenticate";

const supplierRouter = express.Router();
supplierRouter.use(authenticate)

supplierRouter.post("/addSupplier",handleCreateSupplier);
supplierRouter.patch("/:id/updateSupplier",handleUpdateSupplier);
supplierRouter.delete("/:id/deleteSupplier",handleDeleteSupplier);
supplierRouter.get("/getAllSupplier",authenticate,handleGetAllSuppliers);




export default supplierRouter;
