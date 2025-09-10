import { Controller, Get, Post, Req } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  @Post('login')
  login(@Req() req) {
    return req.user; // { id, username, displayName, ... }
  }

  @Get('me')
  me(@Req() req) {
    return req.user;
  }

  @Post('logout')
  logout(@Req() req) {
    req.logout?.((err) => {
      if (err) throw err;
    });
    req.session?.destroy(() => {});
    return { ok: true };
  }
}
