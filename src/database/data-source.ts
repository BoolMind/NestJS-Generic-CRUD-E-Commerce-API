import * as dotenv from 'dotenv';
import { DataSource } from 'typeorm';
import { databaseConfig } from './../config/database.config';

import { User } from '../modules/users/entities/user.entity';
import { Category } from '../modules/categories/entities/category.entity';
import { Product } from '../modules/products/entities/product.entity';

dotenv.config();

export const AppDataSource = new DataSource({
  ...databaseConfig(),

  entities: [User, Category, Product],

  migrations: [__dirname + '/migrations/*{.ts,.js}'],
});

export default AppDataSource;
