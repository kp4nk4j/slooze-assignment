import { Test, TestingModule } from '@nestjs/testing';
import { AuthGuard } from './auth.guard';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

describe('AuthGuard', () => {
  let guard: AuthGuard;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthGuard,
        // Provide mock (fake) versions of the dependencies
        {
          provide: JwtService,
          useValue: {
            verifyAsync: jest.fn(), // A mock function for verifyAsync
          },
        },
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn(), // A mock function for get
          },
        },
      ],
    }).compile();

    guard = module.get<AuthGuard>(AuthGuard);
  });

  it('should be defined', () => {
    expect(guard).toBeDefined();
  });
});
