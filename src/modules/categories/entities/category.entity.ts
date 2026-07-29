import { Column, Entity, OneToMany } from 'typeorm';
import { AppBaseEntity } from '../../../common/base';
import { Product } from '../../products/entities/product.entity';
@Entity('categories')
export class Category extends AppBaseEntity {
  @Column({
    type: 'varchar',
    length: 150,
    nullable: false,
  })
  name!: string;
  @Column({
    type: 'text',
    nullable: true,
  })
  description?: string;
  @OneToMany(() => Product, (product) => product.category, {
    cascade: false,
    eager: false,
  })
  products!: Product[];
}
