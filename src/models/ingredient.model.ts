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
import { Category } from './category.model.js';
import { ProductIngredient } from './product-ingredients.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'ingredients', timestamps: false })
export class Ingredient extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @AllowNull(false)
  @Column(DataType.STRING(255))
  declare name: string;

  @AllowNull(false)
  @Column({ field: 'image_url', type: DataType.STRING(255) })
  declare imageUrl: string;

  @Column(DataType.TEXT)
  declare description: string | null;

  @Column({ type: DataType.INTEGER, defaultValue: 0 })
  declare price: number | null;

  @Column({ field: 'is_active', type: DataType.BOOLEAN, defaultValue: true })
  declare isActive: boolean | null;

  @Column({ field: 'is_required', type: DataType.BOOLEAN, defaultValue: false })
  declare isRequired: boolean | null;

  @ForeignKey(() => Category)
  @AllowNull(false)
  @Column({ field: 'category_id', type: DataType.INTEGER })
  declare categoryId: number;

  @BelongsTo(() => Category)
  declare category: Relation<Category>;

  @HasMany(() => ProductIngredient)
  declare productIngredients: Relation<ProductIngredient>[];
}