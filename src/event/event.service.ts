import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Event } from './entities/event.model';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@Injectable()
export class EventService {
  constructor(
    @InjectModel(Event)
    private eventModel: typeof Event,
  ) {}

  async create(dto: CreateEventDto): Promise<Event> {
    const exists = await this.eventModel.findOne({
      where: { name: dto.name, type: dto.type },
    });
    if (exists) {
      throw new ConflictException('Event with this name and type already exists');
    }

    return this.eventModel.create(dto as any);
  }

  async findAll(): Promise<Event[]> {
    return this.eventModel.findAll();
  }

  async findOne(id: string): Promise<Event> {
    const event = await this.eventModel.findByPk(id);
    if (!event) throw new NotFoundException('Event not found');
    return event;
  }

  async update(id: string, dto: UpdateEventDto): Promise<Event> {
    const event = await this.findOne(id);
    return event.update(dto);
  }

  async remove(id: string): Promise<void> {
    const event = await this.findOne(id);
    await event.destroy();
  }
}
