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
import { Product } from './product.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'product_ingredients', timestamps: false })
export class ProductIngredient extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => Product)
  @AllowNull(false)
  @Column({ field: 'product_id', type: DataType.INTEGER })
  declare productId: number;

  @ForeignKey(() => Ingredient)
  @AllowNull(false)
  @Column({ field: 'ingredient_id', type: DataType.INTEGER })
  declare ingredientId: number;

  @Column({ field: 'is_default', type: DataType.BOOLEAN, defaultValue: false })
  declare isDefault: boolean | null;

  @Column(DataType.INTEGER)
  declare quantity: number | null;

  @BelongsTo(() => Product)
  declare product: Relation<Product>;

  @BelongsTo(() => Ingredient)
  declare ingredient: Relation<Ingredient>;
}