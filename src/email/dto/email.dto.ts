/* eslint-disable prettier/prettier */
import { IsEmail, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SendEmailDto {
  @ApiProperty({
    description: 'List of recipient email addresses',
    example: ['user1@example.com', 'user2@example.com'],
    isArray: true,
  })
  @IsEmail({}, { each: true })
  recipients: string[];

  @ApiProperty({
    description: 'Subject of the email',
    example: 'Account Verification OTP',
  })
  @IsString()
  subject: string;

  @ApiProperty({
    description: 'HTML content of the email',
    example: '<h1>Hello!</h1><p>Your OTP is 123456</p>',
  })
  @IsString()
  html: string;

  @ApiProperty({
    description: 'Optional plain text version of the email',
    example: 'Hello! Your OTP is 123456',
    required: false,
  })
  @IsOptional()
  @IsString()
  text?: string;
}
