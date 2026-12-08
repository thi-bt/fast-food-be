import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  AllowNull,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import { CartItem } from './cart-item.model.js';
import { OrderItem } from './order-item.model.js';
import { Product } from './product.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'product_variants', timestamps: false })
export class ProductVariant extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @AllowNull(false)
  @Column(DataType.STRING(255))
  declare name: string;

  @Column({ type: DataType.ENUM('15cm', '20cm', '30cm'), defaultValue: '15cm' })
  declare size: '15cm' | '20cm' | '30cm' | null;

  @Column({ type: DataType.ENUM('Mong', 'Binh thuong', 'Day'), defaultValue: 'Mong' })
  declare type: 'Mong' | 'Binh thuong' | 'Day' | null;

  @Column({ field: 'modified_price', type: DataType.INTEGER, defaultValue: 0 })
  declare modifiedPrice: number | null;

  @Column({ field: 'is_active', type: DataType.BOOLEAN, defaultValue: true })
  declare isActive: boolean | null;

  @ForeignKey(() => Product)
  @AllowNull(false)
  @Column({ field: 'product_id', type: DataType.INTEGER })
  declare productId: number;

  @BelongsTo(() => Product)
  declare product: Relation<Product>;

  @HasMany(() => OrderItem)
  declare orderItems: Relation<OrderItem>[];

  @HasMany(() => CartItem)
  declare cartItems: Relation<CartItem>[];
}