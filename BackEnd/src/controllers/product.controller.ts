import { Request,Response } from "express";
import { addProduct, deleteProduct, getAllProducts, getProductStockInfo, updateProduct } from "../service/product.service";
getProductStockInfo

// for adding product 
export const handleAddProduct = async (req: Request, res: Response) => {
  try {
    const input = req.body;
    const product = await addProduct(input);
    if(!product.success){
        return res.status(400).json({error:product.message,product})
    }

    return res.status(201).json({message:product.message,product});
  } catch (err:any) {
    console.error("Create Product Error:", err);
    return res.status(400).json({ error: err.message || "Failed to create product" });
  }
};

// for product update 

export const handleUpdateProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const {name,sku,price,quantity,category,supplierId} = req.body;
    const updatedProduct = await updateProduct(id,name,sku,price,quantity,category,supplierId);
    return res.json(updatedProduct);
  } catch (err:any) {
    console.error("Update Product Error:", err);
    return res.status(400).json({ error: err.message || "Failed to update product" });
  }
};

// for deleting the product 
export const handleDeleteProduct = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    const result = await deleteProduct(id);

    if (!result.success) {
      return res.status(404).json({ error: result.message });
    }

    return res.json(result);
  } catch (err) {
    console.error("Delete Product Error:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};


// for getting all products 

export const handleGetAllProducts = async (req: Request, res: Response) => {
  try {
    const result = await getAllProducts();
    return res.json(result);
  } catch (err) {
    console.error("Get Products Error:", err);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

// for getting the stock history of the products 

export const handleGetProductStockInfo = async (req: Request, res: Response) => {
  try {
    const productId = parseInt(req.params.id);
    if (isNaN(productId)) return res.status(400).json({ error: "Invalid product ID" });

    const product = await getProductStockInfo(productId);
    return res.status(200).json({ data: product });
  } catch (err: any) {
    return res.status(500).json({ error: err.message });
  }
};

