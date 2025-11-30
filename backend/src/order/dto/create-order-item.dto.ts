import { IsNotEmpty, IsNumber, IsUUID } from 'class-validator';

export class CreateOrderItemDto {
  @IsUUID()
  @IsNotEmpty()
  menuItemId: string;

  @IsNumber()
  @IsNotEmpty()
  quantity: number;
}
