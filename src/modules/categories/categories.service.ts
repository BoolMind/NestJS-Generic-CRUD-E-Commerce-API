import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BaseService } from '../../common/base';
import { Category } from './entities/category.entity';
import { CreateCategoryDto, UpdateCategoryDto } from './dto';

@Injectable()
export class CategoriesService extends BaseService<
  Category,
  CreateCategoryDto,
  UpdateCategoryDto
> {
  constructor(
    @InjectRepository(Category)
    repo: Repository<Category>,
  ) {
    super(repo);
  }

  protected searchableFields(): (keyof Category)[] {
    return ['name', 'description'];
  }

  async create(data: CreateCategoryDto): Promise<Category> {
    const existing = await this.repository.findOne({
      where: {
        name: data.name,
      },
    });

    if (existing) {
      throw new ConflictException('Category already exists.');
    }

    return super.create(data);
  }

  async update(id: number, data: UpdateCategoryDto): Promise<Category> {
    const category = await this.findById(id);

    if (data.name !== undefined && data.name !== category.name) {
      const existing = await this.repository.findOne({
        where: {
          name: data.name,
        },
      });

      if (existing) {
        throw new ConflictException('Category already exists.');
      }
    }

    return super.update(id, data);
  }
}
