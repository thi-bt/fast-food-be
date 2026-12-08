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
import { Address } from './address.model.js';
import { Order } from './order.model.js';
import { Cart } from './cart.model.js';
import { UserCoupon } from './user-coupon.model.js';
import { Review } from './review.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'users', timestamps: false })
export class User extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @AllowNull(false)
  @Column({ type: DataType.STRING(255), unique: true })
  declare email: string;

  @AllowNull(false)
  @Column(DataType.STRING(255))
  declare password: string;

  @AllowNull(false)
  @Column(DataType.STRING(255))
  declare name: string;

  @Column(DataType.STRING(255))
  declare avatar: string | null;

  @Column(DataType.STRING(255))
  declare phone: string | null;

  @Column({ type: DataType.ENUM('admin', 'customer'), defaultValue: 'customer' })
  declare role: 'admin' | 'customer' | null;

  @Column(DataType.STRING(255))
  declare provider: string | null;

  @HasMany(() => Address)
  declare addresses: Relation<Address>[];

  @HasMany(() => Order)
  declare orders: Relation<Order>[];

  @HasMany(() => Cart)
  declare carts: Relation<Cart>[];

  @HasMany(() => UserCoupon)
  declare userCoupons: Relation<UserCoupon>[];

  @HasMany(() => Review)
  declare reviews: Relation<Review>[];
}