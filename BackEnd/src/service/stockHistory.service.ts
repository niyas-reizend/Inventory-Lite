import dataSource from "../database/datasource";
import { Product } from "../entities/Product";
import { ChangeType, StockHistory } from "../entities/StockHistory";

const productRepo = dataSource.getRepository(Product);
const stockHistoryRepo = dataSource.getRepository(StockHistory);
 
//  to add stock History 
export const createStockHistory = async (productId: number,changeType: ChangeType,quantity: number,remarks: string)=>{
      const product = await productRepo.findOne({ where: { id: productId } });

  if (!product) throw new Error("Product not found");

//  change  the product quantity based on change type
  if (changeType === ChangeType.SOLD || changeType === ChangeType.DAMAGED) {
    if (product.quantity < quantity) {
      throw new Error("Insufficient stock to perform this operation");
    }
    product.quantity -= quantity;
  }
   else if (changeType === ChangeType.RETURNED) {
    product.quantity -= quantity;
  }

  const newHistory = stockHistoryRepo.create({product,changeType,quantity,remarks,});

  await productRepo.save(product); 
  return await stockHistoryRepo.save(newHistory);
}

// to get all the stock history 

export const getAllStockHistory = async () => {
  return await stockHistoryRepo.find({
    relations: ["product"],
    order: { date: "DESC" },
  });
};