import dataSource from "../database/datasource";
import { Product } from "../entities/Product";
import { Supplier } from "../entities/Supplier";


const productRepo = dataSource.getRepository(Product);
const supplierRepo = dataSource.getRepository(Supplier);

// for adding  product 
export const addProduct = async (data: {
  name: string;
  sku: string;
  price: number;
  quantity: number;
  category: string;
  supplierId: number;
})=>{
  const supplier = await supplierRepo.findOneBy({ id: data.supplierId });
  if (!supplier) {
    return {success:false,message:"supplier not found"}
  }

  const product = productRepo.create({
    name: data.name,
    sku: data.sku,
    price: data.price,
    quantity: data.quantity,
    category: data.category,
    supplier,
  });

  await productRepo.save(product)
  return{success:true,message:"Product Successfully added",product}
}

// for updating the product 
export const updateProduct = async (
  id: number,
  name: string,
  sku: string,
  price: number,
  quantity: number,
  category: string,
  supplierId: number
) => {
  const product = await productRepo.findOne({
    where: { id },
    relations: ["supplier"],
  });

  if (!product) {
    return { success: false, message: "Product not found" };
  }

  const supplier = await supplierRepo.findOneBy({ id: supplierId });
  if (!supplier) {
    return { success: false, message: "Supplier not found" };
  }

  product.name = name;
  product.sku = sku;
  product.price = price;
  product.quantity = quantity;
  product.category = category;
  product.supplier = supplier;

  await productRepo.save(product);

  return {
    success: true,
    message: "Product updated successfully",
    product,
  };
};

// for deleting a prroduct 
export const deleteProduct = async (id: number) => {
  const product = await productRepo.findOneBy({ id });

  if (!product) {
    return { success: false, message: "Product not found" };
  }

  await productRepo.remove(product);

  return { success: true, message: "Product deleted successfully" };
};

// for getting all product 
export const getAllProducts = async () => {
  const products = await productRepo.find({
    relations: ["supplier"], 
    order: { id: "ASC" },
  });

  return { success: true, products };
};

// for getting stock history of the product


export const getProductStockInfo = async (id: number) => {

  const product = await productRepo.findOne({
    where: { id },
    relations: ["stockHistories"],
  });

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};