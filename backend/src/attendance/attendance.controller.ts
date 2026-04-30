import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
  Inject,
} from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { AccessTokenGuard } from '../auth/guards/access-token.guard';

console.log('AttendanceController file loaded');

@Controller('attendance')
@UseGuards(AccessTokenGuard)
export class AttendanceController {
  constructor(
    @Inject(AttendanceService)
    private readonly attendanceService: AttendanceService,
  ) {}

  @Get('status')
  async getStatus(@Req() req: any) {
    console.log(
      'getStatus called. this:',
      !!this,
      'this.attendanceService:',
      !!this.attendanceService,
    );
    const userId = req.authUser.userId; // Retrieved from JWT token payload
    return this.attendanceService.getStatus(userId);
  }

  @Post('check-in')
  @UseInterceptors(FileInterceptor('photo'))
  async checkIn(
    @Req() req: any,
    @Body('latitude') latitudeStr: string,
    @Body('longitude') longitudeStr: string,
    @UploadedFile() photo: Express.Multer.File,
  ) {
    if (!latitudeStr || !longitudeStr) {
      throw new BadRequestException('Vui lòng cung cấp tọa độ GPS hợp lệ.');
    }
    if (!photo) {
      throw new BadRequestException('Bắt buộc phải có ảnh bằng chứng.');
    }

    const userId = req.authUser.userId;
    const lat = parseFloat(latitudeStr);
    const lng = parseFloat(longitudeStr);

    return this.attendanceService.checkIn(userId, lat, lng, photo);
  }

  @Post('check-out')
  @UseInterceptors(FileInterceptor('photo'))
  async checkOut(
    @Req() req: any,
    @Body('latitude') latitudeStr: string,
    @Body('longitude') longitudeStr: string,
    @UploadedFile() photo: Express.Multer.File,
  ) {
    if (!latitudeStr || !longitudeStr) {
      throw new BadRequestException('Vui lòng cung cấp tọa độ GPS hợp lệ.');
    }
    if (!photo) {
      throw new BadRequestException('Bắt buộc phải có ảnh bằng chứng.');
    }

    const userId = req.authUser.userId;
    const lat = parseFloat(latitudeStr);
    const lng = parseFloat(longitudeStr);

    return this.attendanceService.checkOut(userId, lat, lng, photo);
  }
}
