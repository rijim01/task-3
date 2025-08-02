/* eslint-disable prettier/prettier */
import { IsEmail, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'The unique email address of the user',
    example: 'rafiul@gmail.com',
  })
  @IsEmail()
  @IsString()
  email: string;

  @ApiProperty({
    description: 'The user password (minimum 6 characters recommended)',
    example: 'securePass123',
  })
  @IsString()
  password: string;
}
