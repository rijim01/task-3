/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable prettier/prettier */
import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { loginDto } from './dto/login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import {
  ApiTags,
  ApiOperation,
  ApiBody,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Login using email, password, and optional OTP' })
  @ApiBody({ type: loginDto })
  @ApiResponse({ status: 200, description: 'Returns JWT access token' })
  async login(@Body() dto: loginDto) {
    return this.authService.login(dto);
  }

  @Post('reset-password')
  @ApiOperation({ summary: 'Reset password using token from email' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        token: {
          type: 'string',
          example: 'jwt_reset_token_here',
        },
        password: {
          type: 'string',
          example: 'newSecurePass123',
        },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Password has been reset' })
  async resetPassword(
    @Body() { token, password }: { token: string; password: string },
  ) {
    return this.authService.resetPassword(token, password);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  @ApiOperation({ summary: 'Get user profile (protected)' })
  @ApiBearerAuth('access-token')
  @ApiResponse({
    status: 200,
    description: 'Returns the logged-in user profile',
  })
  getProfile(@Req() request) {
    return {
      message: 'Welcome to profile',
      user: request.user,
    };
  }
}
