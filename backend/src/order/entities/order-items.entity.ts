import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Order } from './order.entity';
import { MenuItem } from '../../restaurant/entities/menu-item.entity';

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  quantity: number;

  @Column({ type: 'decimal' })
  price: number; // Price of the item *at the time of purchase*

  // --- Relationship to Order ---
  @ManyToOne(() => Order, (order) => order.orderItems)
  order: Order;

  // --- Relationship to MenuItem ---
  @ManyToOne(() => MenuItem)
  menuItem: MenuItem;
}
