import { describe, it, mock, beforeEach } from 'node:test';
import * as assert from 'node:assert';
import { UsersService } from '../../src/users/users.service';
import { PrismaService } from '../../src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';

describe('UsersService', () => {
  let usersService: UsersService;
  let prismaService: any;

  beforeEach(() => {
    prismaService = {
      user: {
        findFirst: mock.fn(),
        create: mock.fn(),
        findUnique: mock.fn(),
        update: mock.fn(),
        count: mock.fn(),
        findMany: mock.fn(),
      },
    };
    usersService = new UsersService(prismaService as any);
  });

  describe('create', () => {
    it('should create a user if data is valid', async () => {
      const dto = {
        username: 'testuser',
        password: 'Password1',
        phone: '1234567890',
      };
      
      prismaService.user.findFirst.mock.mockImplementation(async () => null);
      prismaService.user.create.mock.mockImplementation(async (args: any) => ({
        id: '1',
        ...args.data,
      }));

      const result = await usersService.create(dto);
      
      assert.strictEqual(result.username, dto.username);
      assert.strictEqual(result.phone, dto.phone);
      assert.ok(result.passwordHash);
      assert.notStrictEqual(result.passwordHash, dto.password);
    });

    it('should throw ConflictException if username exists', async () => {
      const dto = {
        username: 'testuser',
        password: 'Password1',
        phone: '1234567890',
      };
      
      prismaService.user.findFirst.mock.mockImplementation(async () => ({
        id: '2',
        username: 'testuser',
        phone: '999',
      }));

      try {
        await usersService.create(dto);
        assert.fail('Should have thrown');
      } catch (e: any) {
        assert.strictEqual(e.message, 'Username already exists');
      }
    });
  });

  describe('findOne', () => {
    it('should throw NotFoundException if user not found', async () => {
      prismaService.user.findUnique.mock.mockImplementation(async () => null);

      try {
        await usersService.findOne('999');
        assert.fail('Should have thrown');
      } catch (e: any) {
        assert.ok(e.message.includes('not found'));
      }
    });

    it('should throw NotFoundException if user is soft deleted', async () => {
      prismaService.user.findUnique.mock.mockImplementation(async () => ({
        id: '1',
        deletedAt: new Date(),
      }));

      try {
        await usersService.findOne('1');
        assert.fail('Should have thrown');
      } catch (e: any) {
        assert.ok(e.message.includes('not found'));
      }
    });
  });

  describe('remove (soft delete)', () => {
    it('should update deletedAt field', async () => {
      prismaService.user.findUnique.mock.mockImplementation(async () => ({
        id: '1',
        deletedAt: null,
      }));
      prismaService.user.update.mock.mockImplementation(async () => ({
        id: '1',
        deletedAt: new Date(),
      }));

      await usersService.remove('1');
      assert.strictEqual(prismaService.user.update.mock.callCount(), 1);
    });
  });
});
