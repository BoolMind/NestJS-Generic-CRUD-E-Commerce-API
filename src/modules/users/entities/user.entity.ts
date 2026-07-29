import { Column, Entity, OneToMany } from 'typeorm';
import { AppBaseEntity } from '../../../common/base';
import { Product } from '../../products/entities/product.entity';
@Entity('users')
export class User extends AppBaseEntity {
  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
  })
  name!: string;
  @Column({
    type: 'varchar',
    length: 150,
    unique: true,
    nullable: false,
  })
  email!: string;
  @OneToMany(() => Product, (product) => product.user, {
    cascade: false,
    eager: false,
  })
  products!: Product[];
}
