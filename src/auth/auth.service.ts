import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async validateUser(
    email: string,
    password: string,
  ): Promise<Omit<User, 'password'>> {
    const user = await this.usersService.findOneByEmail(email);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new UnauthorizedException('Invalid password');
    }

    const { password: _, ...result } = user;
    return result;
  }

  async register(
    email: string,
    password: string,
    displayName: string,
  ): Promise<Omit<User, 'password'>> {
    const foundUser = await this.usersService.findOneByEmail(email);

    if (foundUser) {
      throw new ConflictException('Email already exist');
    }

    const saltOrRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltOrRounds);

    const newUser: User = this.usersService.create({
      email,
      hashedPassword,
      displayName,
    });

    const { password: _, ...result } = newUser;
    return result;
  }
}
