import express from "express";
import { handleCreateStockHistory, handleGetAllStockHistory } from "../controllers/stockHistory.controller";
import { authenticate } from "../middleware/authenticate";

const stockHistoryRouter = express.Router();

stockHistoryRouter.use(authenticate)
stockHistoryRouter.post("/addstockHistory", handleCreateStockHistory);
stockHistoryRouter.get("/getStockHistory", handleGetAllStockHistory);

export default stockHistoryRouter;