import {
  Injectable,
  ConflictException,
  NotFoundException,
  Inject,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { PageOptionsDto } from '../common/pagination/page-options.dto';
import { PageMetaDto } from '../common/pagination/page-meta.dto';
import { PageDto } from '../common/pagination/page.dto';
import { UserEntity } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(@Inject(PrismaService) private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto): Promise<UserEntity> {
    const { password, ...userData } = createUserDto;

    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [
          { username: userData.username },
          { phone: userData.phone },
          userData.employee_id ? { employee_id: userData.employee_id } : {},
        ],
      },
    });

    if (existingUser) {
      if (existingUser.username === userData.username) {
        throw new ConflictException('Username already exists');
      }
      if (existingUser.phone === userData.phone) {
        throw new ConflictException('Phone already exists');
      }
      if (
        userData.employee_id &&
        existingUser.employee_id === userData.employee_id
      ) {
        throw new ConflictException('Employee ID already exists');
      }
    }

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    const user = await this.prisma.user.create({
      data: {
        ...userData,
        passwordHash,
      },
    });

    return new UserEntity(user);
  }

  async findAll(pageOptionsDto: PageOptionsDto): Promise<PageDto<UserEntity>> {
    const page = Number(pageOptionsDto.page || 1);
    const take = Number(pageOptionsDto.take || 10);
    const skip = (page - 1) * take;

    const queryBuilder: any = {
      where: {
        deletedAt: null,
      },
      orderBy: {
        username: 'asc',
      },
      skip,
      take,
    };

    if (pageOptionsDto.search) {
      queryBuilder.where.OR = [
        { username: { contains: pageOptionsDto.search, mode: 'insensitive' } },
        { full_name: { contains: pageOptionsDto.search, mode: 'insensitive' } },
        { phone: { contains: pageOptionsDto.search, mode: 'insensitive' } },
        {
          employee_id: { contains: pageOptionsDto.search, mode: 'insensitive' },
        },
      ];
    }

    const itemCount = await this.prisma.user.count({
      where: queryBuilder.where,
    });
    const users = await this.prisma.user.findMany(queryBuilder);

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });
    const entities = users.map((user) => new UserEntity(user));

    return new PageDto(entities, pageMetaDto);
  }

  async findOne(id: string): Promise<UserEntity> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user || user.deletedAt !== null) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return new UserEntity(user);
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<UserEntity> {
    await this.findOne(id); // Check existence

    // Normalize empty string fields that have unique constraints to null
    const data: UpdateUserDto = { ...updateUserDto };
    if (data.employee_id === '') data.employee_id = null;
    if (data.phone === '') data.phone = undefined;

    try {
      const user = await this.prisma.user.update({
        where: { id },
        data,
      });
      return new UserEntity(user);
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException('A user with this data already exists');
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id); // Check existence

    // Soft delete
    await this.prisma.user.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  async resetPassword(
    id: string,
    resetPasswordDto: ResetPasswordDto,
  ): Promise<void> {
    await this.findOne(id); // Check existence

    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(
      resetPasswordDto.newPassword,
      saltRounds,
    );

    await this.prisma.user.update({
      where: { id },
      data: { passwordHash },
    });
  }
}
