/* eslint-disable prettier/prettier */
import { IsEmail, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RequestTokenDto {
  @ApiProperty({
    description: 'The email address used to request OTP or reset link',
    example: 'rafiul@gmail.com',
  })
  @IsEmail()
  @IsString()
  email: string;
}
