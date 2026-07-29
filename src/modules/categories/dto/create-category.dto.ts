import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
export class CreateCategoryDto {
  @IsNotEmpty({ message: 'name is required' })
  @IsString()
  @MaxLength(150)
  name!: string;
  @IsOptional()
  @IsString()
  description?: string;
}
