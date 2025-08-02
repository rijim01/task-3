/* eslint-disable prettier/prettier */
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { ConfigService } from '@nestjs/config';
import { CreateUserDto } from './dto/user.dto';
import { OTPService } from 'src/otp/otp.service';
import { OTPType } from 'src/otp/type/otpType';
import { EmailService } from 'src/email/email.service';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly configService: ConfigService,
    private readonly otpService: OTPService,
    private readonly emailService: EmailService,
  ) {}

  async register(dto: CreateUserDto){
    const { email, password } = dto;

    const existingUser = await this.userRepository.findOne({
      where: { email },
    });

    if (existingUser) {
      throw new BadRequestException({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = this.userRepository.create({
      email,
      password: hashedPassword,
    });

    await this.userRepository.save(newUser);

    const otp = await this.otpService.generateToken(newUser, OTPType.OTP);

    // ✅ Fixed subject key
    const emailDto = {
      recipients: [email],
      subject: 'OTP for verification',
      html: `Your OTP code is: <strong>${otp}</strong>.<br/>Please use this to verify your account.`,
    };

    // ✅ Send email (fire & forget)
    return await this.emailService.sendEmail(emailDto);

   
  }


  async emailVerification(user: User, otpType: OTPType) {
    const token = await this.otpService.generateToken(user, otpType);

    if (otpType === OTPType.OTP) {
      const emailDto = {
        recipients: [user.email],
        subject: 'OTP for verification',
        html: `Your otp code is: <strong>${token}</strong>.
      <br />Provide this otp to verify your account`,
      };

      //send otp via email
      return await this.emailService.sendEmail(emailDto);
    } else if (otpType === OTPType.RESET_LINK) {
      const resetLink = `${this.configService.get('RESET_PASSWORD_URL')}?token=${token}`;
      const emailDto = {
        recipients: [user.email],
        subject: 'Password Reset Link',
        html: `Click the given link to reset your password: 
        <p><a href="${resetLink}">Reset Password</a></p>`,
      };

      //send reset link by email
      return await this.emailService.sendEmail(emailDto);
    }
  }

  async findByEmail(email: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: {email}
    });

    if(!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}
