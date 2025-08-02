/* eslint-disable prettier/prettier */
import { Controller, Post, Body, NotFoundException } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/user.dto';
import { RequestTokenDto } from './dto/requestToken.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger';
import { OTPType } from 'src/otp/type/otpType';

@ApiTags('User')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register new user and send OTP via email' })
  @ApiResponse({ status: 201, description: 'User created and OTP sent to email' })
  @ApiBody({ type: CreateUserDto })
  async register(@Body() userDto: CreateUserDto) {
    await this.userService.register(userDto);
    return { message: 'User created successfully and OTP sent to email' };
  }

  @Post('request-otp')
  @ApiOperation({ summary: 'Request OTP for account verification' })
  @ApiResponse({ status: 200, description: 'OTP sent successfully to email' })
  @ApiBody({ type: RequestTokenDto })
  async requestOTP(@Body() dto: RequestTokenDto) {
    const { email } = dto;
    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.userService.emailVerification(user, OTPType.OTP);
    return { message: 'OTP sent successfully. Please check email' };
  }

  @Post('forgot-password')
  @ApiOperation({ summary: 'Request password reset link via email' })
  @ApiResponse({ status: 200, description: 'Reset link sent successfully' })
  @ApiBody({ type: RequestTokenDto })
  async forgotPassword(@Body() forgotDto: RequestTokenDto) {
    const { email } = forgotDto;
    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.userService.emailVerification(user, OTPType.RESET_LINK);
    return {
      message: 'Password reset link has been sent. Please check your mail.',
    };
  }
}
