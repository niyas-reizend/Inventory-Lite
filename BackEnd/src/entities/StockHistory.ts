import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Product } from "./Product";


export enum ChangeType {
  SOLD = "Sold",
  DAMAGED = "Damaged",
  RETURNED = "Returned",
}

@Entity()
export class StockHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({type: "enum",enum: ChangeType,})
  changeType: ChangeType;

  @Column()
  quantity: number;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  date: Date;

  @Column({nullable:true})
  remarks: string;

  @ManyToOne(() => Product, (product) => product.stockHistories, {onDelete: "CASCADE",})
  product: Product;
}