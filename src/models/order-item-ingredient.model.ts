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
import { Ingredient } from './ingredient.model.js';
import { OrderItem } from './order-item.model.js';

@Table({ tableName: 'order_item_ingredients', timestamps: false })
export class OrderItemIngredient extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => OrderItem)
  @AllowNull(false)
  @Column({ field: 'order_item_id', type: DataType.INTEGER })
  declare orderItemId: number;

  @ForeignKey(() => Ingredient)
  @AllowNull(false)
  @Column({ field: 'ingredient_id', type: DataType.INTEGER })
  declare ingredientId: number;

  @Column({ type: DataType.INTEGER, defaultValue: 1 })
  declare quantity: number | null;

  @BelongsTo(() => OrderItem)
  declare orderItem: OrderItem;

  @BelongsTo(() => Ingredient)
  declare ingredient: Ingredient;
}