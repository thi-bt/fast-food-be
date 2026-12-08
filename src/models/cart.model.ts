import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  AutoIncrement,
  ForeignKey,
  BelongsTo,
  HasMany,
} from 'sequelize-typescript';
import { CartItem } from './cart-item.model.js';
import { User } from './user.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'carts', timestamps: false })
export class Cart extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @ForeignKey(() => User)
  @Column({ field: 'user_id', type: DataType.INTEGER })
  declare userId: number | null;

  @BelongsTo(() => User)
  declare user: Relation<User>;

  @HasMany(() => CartItem)
  declare items: Relation<CartItem>[];
}