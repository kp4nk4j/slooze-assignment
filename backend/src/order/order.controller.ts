import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
  ParseUUIDPipe,
} from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { AuthGuard } from 'src/auth/guards/auth/auth.guard';
import { Roles } from 'src/auth/decorators/roles/roles.decorator';
import { UserRole } from 'src/auth/enums/user-role.enum';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { UpdatePaymentDto } from './dto/update-payment.dto';

@Controller('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @UseGuards(AuthGuard)
  @Post()
  create(@Body() createOrderDto: CreateOrderDto, @Request() req) {
    return this.orderService.create(createOrderDto, req.user);
  }

  // Manager can only cancel the order
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @UseGuards(AuthGuard, RolesGuard)
  @Patch(':id/cancel')
  cancelOrder(@Param('id', ParseUUIDPipe) id: string) {
    return this.orderService.cancelOrder(id);
  }

  // Pay for an order
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  @UseGuards(AuthGuard, RolesGuard)
  @Patch(':id/pay')
  pay(@Param('id', ParseUUIDPipe) id: string, @Request() req) {
    return this.orderService.pay(id, req.user.sub);
  }

  // Get all orders
  @UseGuards(AuthGuard)
  @Get()
  findAll(@Request() req) {
    return this.orderService.findAll(req.user);
  }

  // Update payment method
  @Roles(UserRole.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  @Patch(':id/payment-method')
  updatePaymentMethod(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updatePaymentDto: UpdatePaymentDto,
  ) {
    return this.orderService.updatePaymentMethod(id, updatePaymentDto.method);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.orderService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOrderDto: UpdateOrderDto) {
    return this.orderService.update(+id, updateOrderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.orderService.remove(+id);
  }
}
