import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { FindOptionsRelations, Repository } from 'typeorm';

import { BaseService } from '../../common/base';

import { User } from './entities/user.entity';

import { CreateUserDto, UpdateUserDto } from './dto';

@Injectable()
export class UsersService extends BaseService<
  User,
  CreateUserDto,
  UpdateUserDto
> {
  constructor(
    @InjectRepository(User)
    repository: Repository<User>,
  ) {
    super(repository);
  }

  protected relations(): FindOptionsRelations<User> {
    return {
      products: true,
    };
  }

  protected searchableFields(): (keyof User)[] {
    return ['name', 'email'];
  }

  async create(data: CreateUserDto): Promise<User> {
    const existing = await this.repository.findOne({
      where: {
        email: data.email,
      },
    });

    if (existing) {
      throw new ConflictException(
        `A user with email "${data.email}" already exists`,
      );
    }

    return super.create(data);
  }

  async update(id: number, data: UpdateUserDto): Promise<User> {
    const user = await this.findById(id);

    if (data.email && data.email !== user.email) {
      const existing = await this.repository.findOne({
        where: {
          email: data.email,
        },
      });

      if (existing) {
        throw new ConflictException(
          `A user with email "${data.email}" already exists`,
        );
      }
    }

    return super.update(id, data);
  }
}
