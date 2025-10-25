import { Injectable } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto';
import { Item } from './models/item.model';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ItemsService {
  private readonly items: Item[] = [
    {
      id: uuidv4(),
      name: 'Dummy 1',
      description: 'first item.',
      createdAt: new Date(),
    },
    {
      id: uuidv4(),
      name: 'Dummy 2',
      createdAt: new Date(),
    },
  ];

  create(createItemDto: CreateItemDto): Item {
    const newItem: Item = {
      id: uuidv4(),
      ...createItemDto,
      createdAt: new Date(),
    };
    this.items.push(newItem);
    return newItem;
  }

  findAll(): Item[] {
    return this.items;
  }
}
