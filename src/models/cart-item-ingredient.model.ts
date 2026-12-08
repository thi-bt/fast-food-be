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
import { CartItem } from './cart-item.model.js';
import { Ingredient } from './ingredient.model.js';

@Table({ tableName: 'cart', timestamps: false })
export class CartItemIngredient extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => CartItem)
  @AllowNull(false)
  @Column({ field: 'cart_item_id', type: DataType.INTEGER })
  declare cartItemId: number;

  @ForeignKey(() => Ingredient)
  @AllowNull(false)
  @Column({ field: 'ingredient_id', type: DataType.INTEGER })
  declare ingredientId: number;

  @Column({ type: DataType.INTEGER, defaultValue: 1 })
  declare quantity: number | null;

  @BelongsTo(() => CartItem)
  declare cartItem: CartItem;

  @BelongsTo(() => Ingredient)
  declare ingredient: Ingredient;
}