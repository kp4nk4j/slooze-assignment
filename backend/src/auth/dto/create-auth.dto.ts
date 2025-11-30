import { IsEmail, IsEnum, IsString, MinLength } from 'class-validator';
import { UserCountry } from '../enums/user-country.enum';
import { UserRole } from '../enums/user-role.enum';

export class CreateAuthDto {
  @IsString()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  password: string;

  @IsEnum(UserRole)
  role: UserRole;

  @IsEnum(UserCountry)
  country: UserCountry;
}
