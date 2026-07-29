import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';
export class CreateProductDto {
  @IsNotEmpty({ message: 'name is required' })
  @IsString()
  @MaxLength(150)
  name!: string;
  @IsOptional()
  @IsString()
  description?: string;
  @IsNotEmpty({ message: 'price is required' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive({ message: 'price must be greater than 0' })
  price!: number;
  @IsNotEmpty({ message: 'userId is required' })
  @IsInt()
  @IsPositive()
  userId!: number;
  @IsNotEmpty({ message: 'categoryId is required' })
  @IsInt()
  @IsPositive()
  categoryId!: number;
}
