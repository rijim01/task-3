/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { OTPService } from './otp.service';
import { OTP } from './entities/otp.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';


@Module({
  imports: [TypeOrmModule.forFeature([OTP]), JwtModule],
  providers: [OTPService],
  exports: [OTPService]
})
export class OtpModule {}
