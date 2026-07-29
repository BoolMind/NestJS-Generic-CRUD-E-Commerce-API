import { NotFoundException } from '@nestjs/common';
import {
  Repository,
  DeepPartial,
  FindOptionsWhere,
  FindOptionsRelations,
  FindOptionsOrder,
  ILike,
} from 'typeorm';
import { QueryDeepPartialEntity as QDPE } from 'typeorm/query-builder/QueryPartialEntity';

import { AppBaseEntity } from './base.entity';
import { IPaginationOptions, IPaginatedResult } from '../interfaces';

export abstract class BaseService<
  TEntity extends AppBaseEntity,
  TCreateInput = DeepPartial<TEntity>,
  TUpdateInput = DeepPartial<TEntity>,
> {
  protected constructor(protected readonly repository: Repository<TEntity>) {}

  protected relations(): FindOptionsRelations<TEntity> {
    return {};
  }

  protected searchableFields(): (keyof TEntity)[] {
    return [];
  }

  async create(data: TCreateInput): Promise<TEntity> {
    const entity = this.repository.create(data as DeepPartial<TEntity>);

    return this.repository.save(entity);
  }

  async findAll(): Promise<TEntity[]> {
    return this.repository.find({
      relations: this.relations(),
    });
  }

  async findById(id: number): Promise<TEntity> {
    const entity = await this.repository.findOne({
      where: {
        id,
      } as FindOptionsWhere<TEntity>,
      relations: this.relations(),
    });

    if (!entity) {
      throw new NotFoundException(`Resource with id ${id} not found`);
    }

    return entity;
  }

  async update(id: number, data: TUpdateInput): Promise<TEntity> {
    await this.findById(id);

    await this.repository.update(id, data as QDPE<TEntity>);

    return this.findById(id);
  }

  async delete(id: number): Promise<void> {
    await this.findById(id);

    await this.repository.delete(id);
  }

  async softDelete(id: number): Promise<TEntity> {
    await this.findById(id);

    await this.repository.softDelete(id);

    const deletedEntity = await this.repository.findOne({
      where: {
        id,
      } as FindOptionsWhere<TEntity>,
      withDeleted: true,
      relations: this.relations(),
    });

    if (!deletedEntity) {
      throw new NotFoundException(`Resource with id ${id} not found`);
    }

    return deletedEntity;
  }

  async restore(id: number): Promise<TEntity> {
    const result = await this.repository.restore(id);

    if (!result.affected) {
      throw new NotFoundException(
        `Resource with id ${id} not found or not deleted`,
      );
    }

    const restoredEntity = await this.repository.findOne({
      where: { id } as FindOptionsWhere<TEntity>,
      relations: this.relations(),
    });

    if (!restoredEntity) {
      throw new NotFoundException(
        `Resource with id ${id} not found after restore`,
      );
    }

    return restoredEntity;
  }

  async paginate(
    options: IPaginationOptions,
  ): Promise<IPaginatedResult<TEntity>> {
    const page = options.page && options.page > 0 ? options.page : 1;

    const MAX_LIMIT = 100;
    const limit =
      options.limit && options.limit > 0
        ? Math.min(options.limit, MAX_LIMIT)
        : 10;

    const fields = options.searchableFields ?? this.searchableFields();

    const where:
      FindOptionsWhere<TEntity>[] | FindOptionsWhere<TEntity> | undefined =
      options.search && fields.length
        ? fields.map(
            (field) =>
              ({
                [field]: ILike(`%${options.search}%`),
              }) as FindOptionsWhere<TEntity>,
          )
        : undefined;

    const order = (
      options.sortBy
        ? { [options.sortBy]: options.sortOrder ?? 'DESC' }
        : { id: 'DESC' }
    ) as FindOptionsOrder<TEntity>;

    const [items, totalItems] = await this.repository.findAndCount({
      where,
      relations: this.relations(),
      skip: (page - 1) * limit,
      take: limit,
      order,
    });

    return {
      items,
      meta: {
        totalItems,
        itemCount: items.length,
        itemsPerPage: limit,
        totalPages: totalItems > 0 ? Math.ceil(totalItems / limit) : 0,
        currentPage: page,
      },
    };
  }
}
