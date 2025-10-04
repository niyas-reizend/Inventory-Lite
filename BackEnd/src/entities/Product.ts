import { Entity,ManyToOne,PrimaryGeneratedColumn,Column, OneToMany } from "typeorm";
import { Supplier } from "./Supplier";
import { StockEntry } from "./StockEntry";
import { StockHistory } from "./StockHistory";


@Entity()
export class Product{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    name:string;

    @Column({unique:true})
    sku:string;

    @Column('decimal',{precision:10,scale:2})
    price:number;

    @Column()
    quantity: number;

    @Column()
    category: string;

    @ManyToOne(() => Supplier, (supplier) => supplier.products, {onDelete: "SET NULL",})
    supplier: Supplier;

    @OneToMany(() => StockEntry, (entry) => entry.product)
    stockEntries: StockEntry[];

    @OneToMany(() => StockHistory, (history) => history.product)
    stockHistories: StockHistory[];
}