import {
  Controller,
  Get,
  HttpCode,
  InternalServerErrorException,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiBody } from '@nestjs/swagger';
import { LoginDto } from './dto/login.dto';
import type { Request, Response } from 'express';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { Public } from './public.decorator';

@Controller('auth')
export class AuthController {
  @Public()
  @UseGuards(LocalAuthGuard)
  @Post('login')
  @HttpCode(200)
  @ApiBody({ type: LoginDto })
  login(@Req() req: Request) {
    return { user: req.user };
  }

  @Get('me')
  me(@Req() req: Request) {
    return { user: req.user };
  }
  @Post('logout')
  @HttpCode(204)
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    await new Promise<void>((resolve, reject) =>
      req.logout?.((err?: any) => (err ? reject(err) : resolve())),
    ).catch(() => {
      throw new InternalServerErrorException('로그아웃 처리 실패');
    });

    if (req.session) {
      await new Promise<void>((resolve, reject) =>
        req.session.destroy((err) => (err ? reject(err) : resolve())),
      ).catch(() => {
        throw new InternalServerErrorException('세션 삭제 실패');
      });
    }

    res.clearCookie('connect.sid', {
      path: '/',
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
    });

    return;
  }
}
