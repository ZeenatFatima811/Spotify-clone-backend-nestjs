import { Controller, Get, Req, Request, UseGuards } from '@nestjs/common';
import { AppService } from './app.service';
import { JwtAuthGaurd } from './auth/jwt-guard';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('profile')
  @UseGuards(JwtAuthGaurd)
  @ApiBearerAuth('JWT-auth')
  getProfile(
    @Request()
    req,
  ) {
    delete req.user.password;
    // return {
    //   msg: 'authenticated with api key',
    //   user: req.user,
    // };
    return req.user;
  }
}
