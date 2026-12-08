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
import { Order } from './order.model.js';
import { OrderItemIngredient } from './order-item-ingredient.model.js';
import { Product } from './product.model.js';
import { ProductVariant } from './product-variant.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'order_items', timestamps: false })
export class OrderItem extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Order)
  @AllowNull(false)
  @Column({ field: 'order_id', type: DataType.INTEGER })
  declare orderId: number;

  @ForeignKey(() => Product)
  @AllowNull(false)
  @Column({ field: 'product_id', type: DataType.INTEGER })
  declare productId: number;

  @Column({ type: DataType.INTEGER, defaultValue: 1 })
  declare quantity: number | null;

  @ForeignKey(() => ProductVariant)
  @Column({ field: 'variant_id', type: DataType.INTEGER })
  declare variantId: number | null;

  @BelongsTo(() => Order)
  declare order: Relation<Order>;

  @BelongsTo(() => Product)
  declare product: Relation<Product>;

  @BelongsTo(() => ProductVariant)
  declare variant: Relation<ProductVariant>;

  @HasMany(() => OrderItemIngredient)
  declare ingredients: Relation<OrderItemIngredient>[];
}