import {
  ExecutionContext,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';

@Injectable()
export class LocalAuthGuard extends AuthGuard('local') {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const can = (await super.canActivate(context)) as boolean;
    if (!can) return false;

    const req: Request = context.switchToHttp().getRequest();

    if (req.session?.regenerate) {
      try {
        await new Promise<void>((resolve, reject) =>
          req.session.regenerate((err) => (err ? reject(err) : resolve())),
        );
      } catch (e) {
        throw new InternalServerErrorException('세션 재발급 실패' + e.message);
      }
    }

    await super.logIn(req);

    return true;
  }
}
