import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsRelations, Repository } from 'typeorm';

import { BaseService } from '../../common/base';
import { IPaginatedResult } from '../../common/interfaces';
import { SEARCH_LIMIT } from '../../common/constants';

import { Product } from './entities/product.entity';
import { CreateProductDto, ProductQueryDto, UpdateProductDto } from './dto';

import { UsersService } from '../users';
import { CategoriesService } from '../categories';

@Injectable()
export class ProductsService extends BaseService<
  Product,
  CreateProductDto,
  UpdateProductDto
> {
  constructor(
    @InjectRepository(Product)
    repo: Repository<Product>,
    private readonly usersService: UsersService,
    private readonly categoriesService: CategoriesService,
  ) {
    super(repo);
  }

  protected relations(): FindOptionsRelations<Product> {
    return {
      user: true,
      category: true,
    };
  }

  protected searchableFields(): (keyof Product)[] {
    return ['name', 'description'];
  }

  async create(data: CreateProductDto): Promise<Product> {
    if (data.userId !== undefined) {
      await this.usersService.findById(data.userId);
    }

    if (data.categoryId !== undefined) {
      await this.categoriesService.findById(data.categoryId);
    }

    return super.create(data);
  }

  async update(id: number, data: UpdateProductDto): Promise<Product> {
    if (data.categoryId !== undefined) {
      await this.categoriesService.findById(data.categoryId);
    }

    return super.update(id, data);
  }

  async search(keyword: string): Promise<Product[]> {
    const result = await this.paginate({
      page: 1,
      limit: SEARCH_LIMIT,
      search: keyword,
    });

    return result.items;
  }

  async findByUser(userId: number): Promise<Product[]> {
    await this.usersService.findById(userId);

    return this.repository.find({
      where: { userId },
      relations: this.relations(),
    });
  }

  async findByCategory(categoryId: number): Promise<Product[]> {
    await this.categoriesService.findById(categoryId);

    return this.repository.find({
      where: { categoryId },
      relations: this.relations(),
    });
  }

  async paginateProducts(
    query: ProductQueryDto,
  ): Promise<IPaginatedResult<Product>> {
    return this.paginate({
      page: query.page,
      limit: query.limit,
      search: query.search,
      sortBy: query.sortBy,
      sortOrder: query.sortOrder,
    });
  }
}
