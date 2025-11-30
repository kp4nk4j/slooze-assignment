import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-items.entity';
import { MenuItem } from 'src/restaurant/entities/menu-item.entity';
import { OrderStatus } from './enums/order-status.enum';
import { UserRole } from 'src/auth/enums/user-role.enum';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepository: Repository<OrderItem>,
    @InjectRepository(MenuItem)
    private menuItemRepository: Repository<MenuItem>,
  ) {}

  // Create order by member
  async create(createOrderDto: CreateOrderDto, user: any) {
    const menuItemIds = createOrderDto.items.map((item) => item.menuItemId);

    // Find all corresponding menu items from the database
    const menuItems = await this.menuItemRepository.findBy({
      id: In(menuItemIds),
    });

    if (menuItems.length !== menuItemIds.length) {
      throw new BadRequestException('One or more menu items not found');
    }

    // Create a map for easy price lookup (e.g., 'item-id-123' -> 9.99)
    const priceMap = new Map(menuItems.map((item) => [item.id, item.price]));
    let totalPrice = 0;
    const orderItems: OrderItem[] = [];

    for (const dtoItem of createOrderDto.items) {
      const price = Number(priceMap.get(dtoItem.menuItemId));
      const quantity = dtoItem.quantity;

      totalPrice += price * quantity;

      const orderItem = this.orderItemRepository.create({
        quantity: quantity,
        price: price,
        menuItem: { id: dtoItem.menuItemId },
      });
      orderItems.push(orderItem);
    }

    // Create the main Order entity
    const order = this.orderRepository.create({
      user: { id: user.sub },
      totalPrice: totalPrice,
      orderItems: orderItems,
    });

    return this.orderRepository.save(order);
  }

  // Cancel order by manager
  async cancelOrder(orderId: string) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
    });

    if (!order) {
      throw new NotFoundException(`Order with ID ${orderId} not found`);
    }

    if (order.status !== OrderStatus.PENDING) {
      throw new BadRequestException(
        `Cannot cancel an order with status: ${order.status}`,
      );
    }

    order.status = OrderStatus.CANCELLED;
    return this.orderRepository.save(order);
  }

  async findAll(user: any) {
    console.log('use role@@@@@@@@@@', user.role);
    if (user.role === UserRole.ADMIN) {
      return this.orderRepository.find({
        relations: ['orderItems', 'orderItems.menuItem', 'user'],
      });
    }

    // If MANAGER, return orders from their country
    if (user.role === UserRole.MANAGER) {
      console.log('I am here', user.country);
      const result = await this.orderRepository.find({
        where: {
          user: {
            country: user.country,
          },
        },
        relations: ['orderItems', 'orderItems.menuItem', 'user'],
      });
      console.log('dhgiuehgiuehg', result);
      return result;
    }

    return this.orderRepository.find({
      where: {
        user: {
          id: user.sub, // Filter by the user's ID
        },
      },
      relations: ['orderItems', 'orderItems.menuItem', 'user'],
    });
  }

  // Payment service
  async pay(orderId: string, userId: string) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
    });
    if (!order) {
      throw new NotFoundException(`Order with ID ${orderId} not found`);
    }

    if (order.status !== OrderStatus.PENDING) {
      throw new BadRequestException(
        `Cannot pay for an order with status: ${order.status}`,
      );
    }

    order.status = OrderStatus.COMPLETED;
    order.paidBy = userId;
    return this.orderRepository.save(order);
  }

  // Update payment method
  async updatePaymentMethod(orderId: string, method: string) {
    const order = await this.orderRepository.findOne({
      where: { id: orderId },
    });

    if (!order) {
      throw new NotFoundException(`Order with ID ${orderId} not found`);
    }

    order.paymentMethod = method;
    return this.orderRepository.save(order);
  }

  // Get one order by order ID
  findOne(id: number) {
    return `This action returns a #${id} order`;
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    return `This action updates a #${id} order`;
  }

  remove(id: number) {
    return `This action removes a #${id} order`;
  }
}
