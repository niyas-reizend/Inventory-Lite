import { Request,Response } from "express";
import { createStockHistory, getAllStockHistory } from "../service/stockHistory.service";
import { log } from "console";

// add stock history 
export const handleCreateStockHistory = async (req: Request, res: Response) => {
  try {
        const { productId, changeType, quantity, remarks } = req.body;
        
        if (!productId || !changeType || !quantity || !remarks) {
        return res.status(400).json({ error: "Missing required fields" });
        }

        const newEntry = await createStockHistory(productId,changeType,quantity,remarks);

        return res.status(201).json({ message: "Stock history recorded", data: newEntry });
  } 
  catch (err: any) {
    return res.status(500).json({ error: err.message || "Internal server error" });
  }
};

// to get all the stockHistory 
export const handleGetAllStockHistory = async (req: Request, res: Response) => {
  try {
    const history = await getAllStockHistory();
    return res.status(200).json({ data: history });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to fetch stock history" });
  }
};
