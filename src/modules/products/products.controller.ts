import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ResponseMessage } from '../../common/decorators';
import { ProductsService } from './products.service';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ResponseMessage('Product created successfully.')
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Get()
  @ResponseMessage('Products retrieved successfully.')
  findAll(@Query() query: ProductQueryDto) {
    return this.productsService.paginateProducts(query);
  }

  @Get('search')
  @ResponseMessage('Products retrieved successfully.')
  search(@Query('keyword') keyword: string) {
    if (!keyword || !keyword.trim()) {
      throw new BadRequestException('Search keyword is required.');
    }

    return this.productsService.search(keyword.trim());
  }

  @Get('user/:userId')
  @ResponseMessage('User products retrieved successfully.')
  findByUser(@Param('userId', ParseIntPipe) userId: number) {
    return this.productsService.findByUser(userId);
  }

  @Get('category/:categoryId')
  @ResponseMessage('Category products retrieved successfully.')
  findByCategory(@Param('categoryId', ParseIntPipe) categoryId: number) {
    return this.productsService.findByCategory(categoryId);
  }

  @Get(':id')
  @ResponseMessage('Product retrieved successfully.')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findById(id);
  }

  @Put(':id')
  @ResponseMessage('Product updated successfully.')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateProductDto) {
    return this.productsService.update(id, dto);
  }

  @Delete(':id')
  @ResponseMessage('Product deleted successfully.')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.delete(id);
  }

  @Delete(':id/soft')
  @ResponseMessage('Product soft deleted successfully.')
  softDelete(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.softDelete(id);
  }

  @Patch(':id/restore')
  @ResponseMessage('Product restored successfully.')
  restore(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.restore(id);
  }
}
