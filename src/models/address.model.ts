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
import { User } from './user.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'addresses', timestamps: false })
export class Address extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column(DataType.STRING(255))
  declare street: string | null;

  @AllowNull(false)
  @Column(DataType.STRING(255))
  declare city: string;

  @AllowNull(false)
  @Column(DataType.STRING(255))
  declare district: string;

  @Column(DataType.STRING(255))
  declare ward: string | null;

  @AllowNull(false)
  @Column(DataType.FLOAT)
  declare longitude: number;

  @AllowNull(false)
  @Column(DataType.FLOAT)
  declare latitude: number;

  @Column({ field: 'is_default', type: DataType.BOOLEAN, defaultValue: false })
  declare isDefault: boolean | null;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column({ field: 'user_id', type: DataType.INTEGER })
  declare userId: number;

  @BelongsTo(() => User)
  declare user: Relation<User>;

  @HasMany(() => Order)
  declare orders: Relation<Order>[];
}