import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { SignInDto } from './dto/sign-in.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  // Register user
  async create(createAuthDto: CreateAuthDto) {
    try {
    } catch (error) {}
    const userExists = await this.userRepository.findOne({
      where: { email: createAuthDto.email },
    });

    if (userExists) {
      throw new ConflictException('Email already in use');
    }
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(createAuthDto.password, salt);
    const user = this.userRepository.create({
      ...createAuthDto,
      password: hashedPassword,
    });

    const newUser = await this.userRepository.save(user);

    if (newUser?.password) {
      delete (newUser as any).password;
    }
    return newUser;
  }

  // Get Access token
  async signIn(signInDto: SignInDto) {
    const user = await this.userRepository.findOne({
      where: { email: signInDto.email },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(signInDto.password, user.password);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // 3. Generate JWT payload
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      country: user.country,
    };

    const secret = this.configService.get('JWT_SECRET_KEY');

    // 4. Sign and return the token
    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }

  // We will fill these in later
  findAll() {
    return `This action returns all auth`;
  }

  // Find one user using user id
  async findOne(id: string) {
    const user = await this.userRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }

    if (user?.password) {
      delete (user as any).password;
    }
    return user;
  }

  // Update user
  update(id: number, updateAuthDto: any) {
    return `This action updates a #${id} auth`;
  }

  // Delete user
  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
