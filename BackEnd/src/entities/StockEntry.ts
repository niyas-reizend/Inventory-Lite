import { Entity,PrimaryGeneratedColumn,Column,ManyToOne } from "typeorm";
import { Product } from "./Product";

@Entity()

export class StockEntry{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    quantityAdded:number;

    @Column({type:"timestamp", default:()=>"CURRENT_TIMESTAMP"})
    date:Date;

    @Column()
    note:string;

    @ManyToOne(()=>Product,(product)=>product.stockEntries,{onDelete:"CASCADE"})
    product:Product;

}