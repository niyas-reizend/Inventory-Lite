import express from "express";
import { handleAddStockEntry, handleGetAllStockEntries } from "../controllers/stockEntry.controller";
import { authenticate } from "../middleware/authenticate";



const stockEntryRouter = express.Router();
stockEntryRouter.use(authenticate)
stockEntryRouter.post("/addEntry", handleAddStockEntry);
stockEntryRouter.get("/getEntry", handleGetAllStockEntries);

export default stockEntryRouter;