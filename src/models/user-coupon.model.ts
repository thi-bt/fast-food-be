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
import { Coupon } from './coupon.model.js';
import { User } from './user.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'user_coupons', timestamps: false })
export class UserCoupon extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column({ field: 'is_used', type: DataType.BOOLEAN, defaultValue: false })
  declare isUsed: boolean | null;

  @Column({ field: 'used_at', type: DataType.DATE })
  declare usedAt: Date | null;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column({ field: 'user_id', type: DataType.INTEGER })
  declare userId: number;

  @ForeignKey(() => Coupon)
  @AllowNull(false)
  @Column({ field: 'coupon_id', type: DataType.INTEGER })
  declare couponId: number;

  @BelongsTo(() => User)
  declare user: Relation<User>;

  @BelongsTo(() => Coupon)
  declare coupon: Relation<Coupon>;
}