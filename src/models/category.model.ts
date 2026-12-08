import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  AllowNull,
  HasMany,
} from 'sequelize-typescript';
import { Ingredient } from './ingredient.model.js';
import { Product } from './product.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'categories', timestamps: false })
export class Category extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @AllowNull(false)
  @Column({ type: DataType.STRING(255), unique: true })
  declare name: string;

  @AllowNull(false)
  @Column({ type: DataType.STRING(255), unique: true })
  declare slug: string;

  @Column(DataType.TEXT)
  declare description: string | null;

  @Column({ field: 'sort_order', type: DataType.INTEGER, defaultValue: 0 })
  declare sortOrder: number | null;

  @Column({ field: 'is_active', type: DataType.BOOLEAN, defaultValue: true })
  declare isActive: boolean | null;

  @HasMany(() => Product)
  declare products: Relation<Product>[];

  @HasMany(() => Ingredient)
  declare ingredients: Relation<Ingredient>[];
}