import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { User } from '../../auth/entities/user.entity';
import { OrderStatus } from '../enums/order-status.enum';
import { OrderItem } from './order-items.entity';

@Entity('tbl_orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  // --- Relationship to User ---
  @ManyToOne(() => User)
  user: User;
  // ----------------------------

  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @Column({ type: 'decimal' })
  totalPrice: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @Column({ default: 'CASH' })
  paymentMethod: string;

  @Column({ nullable: true }) // It's null until someone pays
  paidBy: string;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  orderItems: OrderItem[];
}
