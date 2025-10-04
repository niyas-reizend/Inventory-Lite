import dataSource from "../database/datasource";
import { Product } from "../entities/Product";
import { StockEntry } from "../entities/StockEntry";




const stockEntryRepo = dataSource.getRepository(StockEntry);
const productRepo = dataSource.getRepository(Product);

// add entry 
export const addStockEntry = async (productId: number,quantityAdded: number,note: string) => {
  const product = await productRepo.findOne({ where: { id: productId } });
  if (!product) {
    return { success: false, message: "Product not found" };
  }

  const newEntry = stockEntryRepo.create({quantityAdded,note,product,});

  await stockEntryRepo.save(newEntry);

  product.quantity += quantityAdded;
  await productRepo.save(product);

  return {success: true,message: "Stock entry added successfully",entry: newEntry,};

};


// get all stock entries 

export const getAllStockEntries = async () => {
  const entries = await stockEntryRepo.find({
    relations: ["product"], // so we can access product name
    order: {
      date: "DESC",
    },
  });

  return entries.map((entry) => ({
    id: entry.id,
    quantityAdded: entry.quantityAdded,
    note: entry.note,
    date: entry.date,
    product: {
      id: entry.product.id,
      name: entry.product.name,
    },
  }));
};
