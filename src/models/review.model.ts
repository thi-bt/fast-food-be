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
} from 'sequelize-typescript';
import { Order } from './order.model.js';
import { Product } from './product.model.js';
import { User } from './user.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'reviews', timestamps: false })
export class Review extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @AllowNull(false)
  @Column({ type: DataType.INTEGER, comment: '1-5' })
  declare rating: number;

  @Column(DataType.TEXT)
  declare comment: string | null;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column({ field: 'user_id', type: DataType.INTEGER })
  declare userId: number;

  @ForeignKey(() => Product)
  @AllowNull(false)
  @Column({ field: 'product_id', type: DataType.INTEGER })
  declare productId: number;

  @ForeignKey(() => Order)
  @AllowNull(false)
  @Column({ field: 'order_id', type: DataType.INTEGER })
  declare orderId: number;

  @BelongsTo(() => User)
  declare user: Relation<User>;

  @BelongsTo(() => Product)
  declare product: Relation<Product>;

  @BelongsTo(() => Order)
  declare order: Relation<Order>;
}