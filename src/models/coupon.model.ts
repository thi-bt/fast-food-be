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
import { UserCoupon } from './user-coupon.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'coupons', timestamps: false })
export class Coupon extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @AllowNull(false)
  @Column({ type: DataType.STRING(255), unique: true })
  declare code: string;

  @AllowNull(false)
  @Column(DataType.STRING(255))
  declare name: string;

  @Column(DataType.TEXT)
  declare description: string | null;

  @AllowNull(false)
  @Column(DataType.ENUM('fixed', 'percentage'))
  declare type: 'fixed' | 'percentage';

  @AllowNull(false)
  @Column(DataType.INTEGER)
  declare value: number;

  @Column({ field: 'min_order_amount', type: DataType.INTEGER, defaultValue: 0 })
  declare minOrderAmount: number | null;

  @Column({ field: 'max_users', type: DataType.INTEGER, defaultValue: 1 })
  declare maxUsers: number | null;

  @Column({ field: 'current_users', type: DataType.INTEGER, defaultValue: 0 })
  declare currentUsers: number | null;

  @AllowNull(false)
  @Column({ field: 'valid_from', type: DataType.DATE })
  declare validFrom: Date;

  @AllowNull(false)
  @Column({ field: 'valid_to', type: DataType.DATE })
  declare validTo: Date;

  @Column({ field: 'is_active', type: DataType.BOOLEAN, defaultValue: true })
  declare isActive: boolean | null;

  @HasMany(() => UserCoupon)
  declare userCoupons: Relation<UserCoupon>[];
}