import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../../decorators/roles/roles.decorator';
import { UserRole } from '../../enums/user-role.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // 1. Get the required roles from the @Roles() decorator
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // 2. If no @Roles() decorator is used, allow access
    if (!requiredRoles) {
      return true;
    }

    // 3. Get the user object (attached by the AuthGuard)
    const { user } = context.switchToHttp().getRequest();

    // 4. Check if the user's role is in the required roles list
    return requiredRoles.some((role) => user.role === role);
  }
}
