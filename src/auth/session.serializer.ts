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
    console.log('[SERIALIZE]', user);
    done(null, user.userId);
  }

  async deserializeUser(userId: number, done) {
    try {
      const user = await this.usersService.findOneByUserId(userId);
      if (!user) return done(null, false);
      const { password, ...safe } = user;
      return done(null, safe);
    } catch (e) {
      return done(e);
    }
  }
}
