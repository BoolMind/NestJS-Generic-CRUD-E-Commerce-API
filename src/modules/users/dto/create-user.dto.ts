import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';
export class CreateUserDto {
  @IsNotEmpty({ message: 'name is required' })
  @IsString()
  @MaxLength(100)
  name!: string;
  @IsNotEmpty({ message: 'email is required' })
  @IsEmail({}, { message: 'email must be a valid email address' })
  @MaxLength(150)
  email!: string;
}
