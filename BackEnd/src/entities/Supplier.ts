import { Entity,OneToMany,PrimaryGeneratedColumn,Column } from "typeorm";
import { Product } from "./Product";
Product

@Entity()
export class Supplier{
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    name:string;

    @Column()
    email:string;

    @Column()
    contact:string;

    @Column()
    address:string;

    @OneToMany(()=>Product,(product)=>product.supplier)
    products:Product[];



}