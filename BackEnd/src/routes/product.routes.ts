import express, { Router } from "express";
import { handleAddProduct, handleDeleteProduct, handleGetAllProducts, handleGetProductStockInfo, handleUpdateProduct } from "../controllers/product.controller";
import { authenticate } from "../middleware/authenticate";

const productRouter = express.Router();
productRouter.use(authenticate)
productRouter.post('/addProduct',handleAddProduct);
productRouter.patch('/:id/updateProduct',handleUpdateProduct);
productRouter.delete('/:id/deleteProduct',handleDeleteProduct);
productRouter.get('/getAllProduct',handleGetAllProducts);
productRouter.get('/:id/productStockInfo',handleGetProductStockInfo);


export default productRouter;
