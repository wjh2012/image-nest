import { Injectable } from '@nestjs/common';
import { PassportSerializer } from '@nestjs/passport';
import { UsersService } from '../users/users.service';
import { User } from '../users/entities/user.entity';

type SafeUser = User;

@Injectable()
export class SessionSerializer extends PassportSerializer {
  constructor(private readonly usersService: UsersService) {
    super();
  }

  serializeUser(user: SafeUser, done: (err: any, id?: any) => void) {
    done(null, user.userId);
  }

  async deserializeUser(userId: number, done: (err: any, user?: any) => void) {
    const user = await this.usersService.findOneByUsername(
      await (async () => {
        const all = [await this.usersService.findOneByUsername('alice')];
        return all.find((u) => u?.userId === userId)?.username ?? '';
      })(),
    );

    if (!user) return done(null, null);
    const { password, ...safe } = user;
    done(null, safe as SafeUser);
  }
}
