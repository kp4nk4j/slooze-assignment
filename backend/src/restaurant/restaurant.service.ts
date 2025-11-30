import { Injectable } from '@nestjs/common';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Restaurant } from './entities/restaurant.entity';
import { IsNull, Not, Repository } from 'typeorm';
import { MenuItem } from './entities/menu-item.entity';

@Injectable()
export class RestaurantService {
  constructor(
    @InjectRepository(Restaurant)
    private restaurantRepository: Repository<Restaurant>,
    @InjectRepository(MenuItem)
    private menuItemRepository: Repository<MenuItem>,
  ) {}

  async seed() {
    // 1. Clear existing data
    await this.menuItemRepository.delete({ id: Not(IsNull()) });
    await this.restaurantRepository.delete({ id: Not(IsNull()) });

    // 2. Create Restaurant 1 (Pizza Place)
    const pizzaPlace = this.restaurantRepository.create({
      name: 'Slooze Pizza',
      address: '123 Pizza St, India',
    });
    await this.restaurantRepository.save(pizzaPlace);

    const pizza1 = this.menuItemRepository.create({
      name: 'Margherita Pizza',
      description: 'Classic cheese and tomato',
      price: 9.99,
      restaurant: pizzaPlace,
    });
    const pizza2 = this.menuItemRepository.create({
      name: 'Pepperoni Pizza',
      description: 'Pepperoni and cheese',
      price: 11.99,
      restaurant: pizzaPlace,
    });
    await this.menuItemRepository.save([pizza1, pizza2]);

    // 3. Create Restaurant 2 (Burger Joint)
    const burgerJoint = this.restaurantRepository.create({
      name: 'Captain Burgers',
      address: '456 Burger Ave, America',
    });
    await this.restaurantRepository.save(burgerJoint);

    const burger1 = this.menuItemRepository.create({
      name: 'Classic Burger',
      description: 'Beef patty, lettuce, tomato',
      price: 8.5,
      restaurant: burgerJoint,
    });
    const fries1 = this.menuItemRepository.create({
      name: 'Fries',
      description: 'Crispy golden fries',
      price: 3.5,
      restaurant: burgerJoint,
    });
    await this.menuItemRepository.save([burger1, fries1]);

    return 'Seeding complete!';
  }

  create(createRestaurantDto: CreateRestaurantDto) {
    return 'This action adds a new restaurant';
  }

  async findAll() {
    return this.restaurantRepository.find({
      relations: ['menuItems'],
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} restaurant`;
  }

  update(id: number, updateRestaurantDto: UpdateRestaurantDto) {
    return `This action updates a #${id} restaurant`;
  }

  remove(id: number) {
    return `This action removes a #${id} restaurant`;
  }
}
