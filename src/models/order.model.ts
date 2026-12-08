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
import { Address } from './address.model.js';
import { OrderItem } from './order-item.model.js';
import { Review } from './review.model.js';
import { User } from './user.model.js';
import type { Relation } from './relation.js';

@Table({ tableName: 'orders', timestamps: false })
export class Order extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @AllowNull(false)
  @Column({ field: 'order_number', type: DataType.INTEGER, unique: true })
  declare orderNumber: number;

  @Column({ field: 'order_status', type: DataType.ENUM('Dang cho', 'Da xac nhan', 'Dang chuan bi', 'San sang', 'Da giao hang', 'Da huy'), defaultValue: 'Dang cho' })
  declare orderStatus: 'Dang cho' | 'Da xac nhan' | 'Dang chuan bi' | 'San sang' | 'Da giao hang' | 'Da huy' | null;

  @Column({ field: 'payment_method', type: DataType.ENUM('Thanh toan khi giao hang', 'Thanh toan online') })
  declare paymentMethod: 'Thanh toan khi giao hang' | 'Thanh toan online' | null;

  @Column({ field: 'payment_status', type: DataType.ENUM('Dang cho', 'Da thanh toan', 'Thanh toan that bai', 'Hoan tien') })
  declare paymentStatus: 'Dang cho' | 'Da thanh toan' | 'Thanh toan that bai' | 'Hoan tien' | null;

  @Column({ field: 'sub_total', type: DataType.INTEGER })
  declare subTotal: number | null;

  @Column({ field: 'delivery_fee', type: DataType.INTEGER })
  declare deliveryFee: number | null;

  @Column(DataType.INTEGER)
  declare discount: number | null;

  @Column(DataType.INTEGER)
  declare total: number | null;

  @Column(DataType.TEXT)
  declare notes: string | null;

  @ForeignKey(() => User)
  @AllowNull(false)
  @Column({ field: 'user_id', type: DataType.INTEGER })
  declare userId: number;

  @ForeignKey(() => Address)
  @AllowNull(false)
  @Column({ field: 'address_id', type: DataType.INTEGER })
  declare addressId: number;

  @BelongsTo(() => User)
  declare user: Relation<User>;

  @BelongsTo(() => Address)
  declare address: Relation<Address>;

  @HasMany(() => OrderItem)
  declare items: Relation<OrderItem>[];

  @HasMany(() => Review)
  declare reviews: Relation<Review>[];
}