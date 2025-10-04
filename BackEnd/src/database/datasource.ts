import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import { User } from "../entities/User";
import { Product } from "../entities/Product";
import { StockEntry } from "../entities/StockEntry";
import { StockHistory } from "../entities/StockHistory";
import { Supplier } from "../entities/Supplier";
dotenv.config();



const dataSource = new DataSource({
    type:"postgres",
    host: process.env.DB_HOST, 
    port:parseInt(process.env.DB_PORT || "5432"),
    username:process.env.DB_USERNAME,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    synchronize:true,
    entities:[User,Supplier,Product,StockEntry,StockHistory]
})

export default dataSource;
