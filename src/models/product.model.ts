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
  BelongsToMany,
} from 'sequelize-typescript';
import { CartItem } from './cart-item.model.js';
import { Category } from './category.model.js';
import { Ingredient } from './ingredient.model.js';
import { OrderItem } from './order-item.model.js';
import { ProductIngredient } from './product-ingredients.model.js';
import { ProductVariant } from './product-variant.model.js';
import { Review } from './review.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'products', timestamps: false })
export class Product extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @AllowNull(false)
  @Column(DataType.STRING(255))
  declare name: string;

  @Column(DataType.TEXT)
  declare description: string | null;

  @AllowNull(false)
  @Column({ field: 'base_price', type: DataType.INTEGER })
  declare basePrice: number;

  @AllowNull(false)
  @Column({ field: 'image_url', type: DataType.STRING(255) })
  declare imageUrl: string;

  @Column({ field: 'is_active', type: DataType.BOOLEAN, defaultValue: true })
  declare isActive: boolean | null;

  @Column({ field: 'is_featured', type: DataType.BOOLEAN, defaultValue: false })
  declare isFeatured: boolean | null;

  @ForeignKey(() => Category)
  @AllowNull(false)
  @Column({ field: 'category_id', type: DataType.INTEGER })
  declare categoryId: number;

  @BelongsTo(() => Category)
  declare category: Relation<Category>;

  @HasMany(() => ProductVariant)
  declare variants: Relation<ProductVariant>[];

  @HasMany(() => ProductIngredient)
  declare productIngredients: Relation<ProductIngredient>[];

  @BelongsToMany(() => Ingredient, () => ProductIngredient)
  declare ingredients: Relation<Ingredient>[];

  @HasMany(() => OrderItem)
  declare orderItems: Relation<OrderItem>[];

  @HasMany(() => CartItem)
  declare cartItems: Relation<CartItem>[];

  @HasMany(() => Review)
  declare reviews: Relation<Review>[];
}