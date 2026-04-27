import { describe, it, mock, beforeEach } from 'node:test';
import * as assert from 'node:assert';
import { UsersController } from '../../src/users/users.controller';

describe('UsersController', () => {
  let usersController: UsersController;
  let usersService: any;

  beforeEach(() => {
    usersService = {
      create: mock.fn(),
      findAll: mock.fn(),
      findOne: mock.fn(),
      update: mock.fn(),
      remove: mock.fn(),
      resetPassword: mock.fn(),
    };
    usersController = new UsersController(usersService as any);
  });

  it('should be defined', () => {
    assert.ok(usersController);
  });

  it('should call usersService.create', async () => {
    const dto = { username: 'test', phone: '123', password: 'pwd' };
    usersService.create.mock.mockImplementation(async () => ({ id: '1' }));
    
    await usersController.create(dto);
    assert.strictEqual(usersService.create.mock.callCount(), 1);
  });

  it('should call usersService.findAll', async () => {
    const pageOptions = { page: 1, take: 10, skip: 0 };
    usersService.findAll.mock.mockImplementation(async () => ({ data: [], meta: {} }));
    
    await usersController.findAll(pageOptions);
    assert.strictEqual(usersService.findAll.mock.callCount(), 1);
  });
});
