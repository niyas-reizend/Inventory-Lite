import { Request,Response } from "express";
import { addStockEntry, getAllStockEntries } from "../service/stockEntry.service";


//  to add stock entry 
export const handleAddStockEntry = async (req: Request, res: Response) => {
  const { productId, quantityAdded, note } = req.body;

  if (!productId || !quantityAdded || !note) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const result = await addStockEntry(productId, quantityAdded, note);
  if (!result.success) {
    return res.status(404).json({ error: result.message });
  }

  return res.status(201).json(result);
};

// to get all the stock entry 
export const handleGetAllStockEntries = async (req: Request, res: Response) => {
  try {
    const stockEntries = await getAllStockEntries();
    res.status(200).json(stockEntries);
  } catch (err) {
    console.error("Error fetching stock entries:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

