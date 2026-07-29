import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { AppBaseEntity } from '../../../common/base';
import { User } from '../../users/entities/user.entity';
import { Category } from '../../categories/entities/category.entity';
@Entity('products')
export class Product extends AppBaseEntity {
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
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: false,
  })
  price!: number;
  @Column({ nullable: false })
  userId!: number;
  @Column({ nullable: false })
  categoryId!: number;
  @ManyToOne(() => User, (user) => user.products, {
    nullable: false,
    eager: false,
    onDelete: 'NO ACTION',
  })
  @JoinColumn({ name: 'userId' })
  @Index()
  user!: User;
  @ManyToOne(() => Category, (category) => category.products, {
    nullable: false,
    eager: false,
    onDelete: 'NO ACTION',
  })
  @JoinColumn({ name: 'categoryId' })
  @Index()
  category!: Category;
}
