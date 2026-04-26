import {
  Controller,
  Post,
  Body,
  Req,
  HttpCode,
  HttpException,
  HttpStatus,
  UseGuards,
  Inject,
} from "@nestjs/common";
import type { Request } from "express";
import { AuthService } from "../services/auth.service";
import type {
  ChangePasswordRequestDto,
  LoginRequestDto,
  LogoutRequestDto,
  RefreshTokenRequestDto,
} from "../dto/auth.dto";
import { AuthenticationError, ValidationError } from "../utils/errors";
import { RateLimiter } from "../guards/rate-limit";
import {
  AccessTokenGuard,
  type AuthenticatedRequest,
} from "../guards/access-token.guard";

@Controller("auth")
export class AuthController {
  private readonly loginLimiter = new RateLimiter(20, 60_000);
  private readonly refreshLimiter = new RateLimiter(60, 60_000);

  constructor(@Inject(AuthService) private readonly authService: AuthService) {}

  @Post("login")
  @HttpCode(HttpStatus.OK)
  async login(@Req() req: Request, @Body() body: LoginRequestDto) {
    if (!this.loginLimiter.allow(`login:${req.ip}`)) {
      throw new HttpException(
        { code: "RATE_LIMITED", message: "Too many requests." },
        429,
      );
    }
    try {
      return await this.authService.login(body);
    } catch (err) {
      this.handleError(err);
    }
  }

  @Post("change-password")
  @HttpCode(HttpStatus.OK)
  @UseGuards(AccessTokenGuard)
  async changePassword(
    @Req() req: AuthenticatedRequest,
    @Body() body: ChangePasswordRequestDto,
  ) {
    const user = req.authUser;
    if (!user) {
      throw new HttpException(
        { code: "AUTH_FAILED", message: "Invalid access token" },
        HttpStatus.UNAUTHORIZED,
      );
    }
    try {
      return await this.authService.changePassword(user, body);
    } catch (err) {
      this.handleError(err);
    }
  }

  @Post("refresh-token")
  @HttpCode(HttpStatus.OK)
  async refreshToken(
    @Req() req: Request,
    @Body() body: RefreshTokenRequestDto,
  ) {
    if (!this.refreshLimiter.allow(`refresh:${req.ip}`)) {
      throw new HttpException(
        { code: "RATE_LIMITED", message: "Too many requests." },
        429,
      );
    }
    try {
      return await this.authService.refreshToken(body);
    } catch (err) {
      this.handleError(err);
    }
  }

  @Post("logout")
  @HttpCode(HttpStatus.OK)
  async logout(@Body() body: LogoutRequestDto) {
    try {
      return await this.authService.logout(body);
    } catch (err) {
      this.handleError(err);
    }
  }

  private handleError(err: unknown): never {
    if (err instanceof ValidationError) {
      throw new HttpException(
        { code: "VALIDATION_ERROR", message: err.message },
        HttpStatus.BAD_REQUEST,
      );
    }
    if (err instanceof AuthenticationError) {
      throw new HttpException(
        { code: "AUTH_FAILED", message: "Invalid login credentials" },
        HttpStatus.UNAUTHORIZED,
      );
    }
    throw new HttpException(
      { code: "INTERNAL_ERROR", message: "Unexpected server error" },
      HttpStatus.INTERNAL_SERVER_ERROR,
    );
  }
}
