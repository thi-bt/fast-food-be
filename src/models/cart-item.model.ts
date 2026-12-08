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
import { Cart } from './cart.model.js';
import { CartItemIngredient } from './cart-item-ingredient.model.js';
import { Product } from './product.model.js';
import { ProductVariant } from './product-variant.model.js';

@Table({ tableName: 'cart_items', timestamps: false })
export class CartItem extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ type: DataType.INTEGER, defaultValue: 1 })
  declare quantity: number | null;

  @ForeignKey(() => Cart)
  @AllowNull(false)
  @Column({ field: 'cart_id', type: DataType.INTEGER })
  declare cartId: number;

  @ForeignKey(() => Product)
  @AllowNull(false)
  @Column({ field: 'product_id', type: DataType.INTEGER })
  declare productId: number;

  @ForeignKey(() => ProductVariant)
  @Column({ field: 'variant_id', type: DataType.INTEGER })
  declare variantId: number | null;

  @BelongsTo(() => Cart)
  declare cart: Cart;

  @BelongsTo(() => Product)
  declare product: Product;

  @BelongsTo(() => ProductVariant)
  declare variant: ProductVariant;

  @HasMany(() => CartItemIngredient)
  declare ingredients: CartItemIngredient[];
}