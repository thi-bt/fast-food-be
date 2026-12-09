
import { Address } from '../models/address.model.js';
import { CartItemIngredient } from '../models/cart-item-ingredient.model.js';
import { CartItem } from '../models/cart-item.model.js';
import { Cart } from '../models/cart.model.js';
import { Category } from '../models/category.model.js';
import { Coupon } from '../models/coupon.model.js';
import { Ingredient } from '../models/ingredient.model.js';
import { OrderItemIngredient } from '../models/order-item-ingredient.model.js';
import { OrderItem } from '../models/order-item.model.js';
import { Order } from '../models/order.model.js';
import { ProductIngredient } from '../models/product-ingredients.model.js';
import { ProductVariant } from '../models/product-variant.model.js';
import { Product } from '../models/product.model.js';
import { Review } from '../models/review.model.js';
import { UserCoupon } from '../models/user-coupon.model.js';
import { User } from '../models/user.model.js';
import { ConfigService } from '@nestjs/config';
import { SequelizeModuleOptions } from '@nestjs/sequelize';
import { Dialect } from 'sequelize';

export const sequelizeConfig = (config: ConfigService): SequelizeModuleOptions => ({
  dialect: config.get<string>('DB_DIALECT') as Dialect,
  host: config.get<string>('DB_HOST'),
  port: Number(config.get<string>('DB_PORT')),
  username: config.get<string>('DB_USERNAME'),
  password: config.get<string>('DB_PASSWORD'),
  database: config.get<string>('DB_NAME'),
  autoLoadModels: true,
  synchronize: true, // chỉ dùng khi dev
  logging: false,
  models: [
    User,
    Category,
    Product,
    ProductVariant,
    Ingredient,
    ProductIngredient,
    Address,
    Order,
    OrderItem,
    OrderItemIngredient,
    Cart,
    CartItem,
    CartItemIngredient,
    Coupon,
    UserCoupon,
    Review,
  ],
});
