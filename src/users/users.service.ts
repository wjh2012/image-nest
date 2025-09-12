import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 1,
      email: 'test@test.com',
      password: 'test',
      displayName: 'test',
    },
    {
      id: 2,
      email: 'john@john.com',
      password: 'changeme',
      displayName: 'john',
    },
  ];

  create(createUserDto: CreateUserDto) {
    const newUser = {
      id: this.users.length > 0 ? this.users[this.users.length - 1].id + 1 : 1,
      ...createUserDto,
    };
    this.users.push(newUser);
    return newUser;
  }

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    return this.users.find((user) => user.id === id);
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    const userIndex = this.users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
      return null;
    }
    this.users[userIndex] = { ...this.users[userIndex], ...updateUserDto };
    return this.users[userIndex];
  }

  remove(id: number) {
    const userIndex = this.users.findIndex((user) => user.id === id);
    if (userIndex === -1) {
      return null;
    }
    const deleted = this.users[userIndex];
    this.users.splice(userIndex, 1);
    return deleted;
  }

  async findOneByEmail(email: string): Promise<User | undefined> {
    return this.users.find((user) => user.email === email);
  }

  async findOneByUserId(userId: number): Promise<User | undefined> {
    return this.users.find((user) => user.id === userId);
  }
}
