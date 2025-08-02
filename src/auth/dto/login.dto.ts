/* eslint-disable prettier/prettier */
import { IsEmail, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class loginDto {
  @ApiProperty({
    description: 'Email address of the user',
    example: 'rafiul@example.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Password for login',
    example: 'securePass123',
  })
  @IsString()
  password: string;

  @ApiProperty({
    description: 'Optional OTP if 2FA or email verification is required',
    example: '123456',
    required: false,
  })
  @IsOptional()
  @IsString()
  otp?: string;
}
