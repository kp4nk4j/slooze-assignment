import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from './entities/order.entity';
import { AuthModule } from 'src/auth/auth.module';
import { OrderItem } from './entities/order-items.entity';
import { MenuItem } from 'src/restaurant/entities/menu-item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Order, OrderItem, MenuItem]), AuthModule],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}
