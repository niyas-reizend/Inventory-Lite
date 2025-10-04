import express from "express";
import userRouter from "./routes/user.routes";
import supplierRouter from "./routes/supplier.routes";
import productRouter from "./routes/product.routes";
import stockEntryRouter from "./routes/stockEntry.routes";
import stockHistoryRouter from "./routes/stockHistory.routes";
import cors from "cors";
import { authenticate } from "./middleware/authenticate";





const app = express();
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173", // <-- frontend URL (Vite/React)
  credentials: true // <-- if you're using cookies or headers like Authorization
}));

app.use('/api',userRouter);
app.use('/api',supplierRouter);
app.use('/api',productRouter);
app.use("/api/", stockEntryRouter);
app.use("/api/", stockHistoryRouter);




export default app;





