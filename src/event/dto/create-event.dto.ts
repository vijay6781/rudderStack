import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { ALLOWED_EVENT_TYPES } from '../entities/event.model';

export class CreateEventDto {
  @IsNotEmpty({ message: 'Event name is required' })
  @IsString({ message: 'Event name must be a string' })
  @MaxLength(255, { message: 'Event name must not exceed 255 characters' })
  name: string;

  @IsNotEmpty({ message: 'Event type is required' })
  @IsString({ message: 'Event type must be a string' })
  @IsIn(ALLOWED_EVENT_TYPES, {
    message: `Event type must be one of: ${ALLOWED_EVENT_TYPES.join(', ')}`,
  })
  type: string;

  @IsOptional()
  @IsString({ message: 'Description must be a string' })
  @MaxLength(1000, { message: 'Description too long (max 1000 characters)' })
  description?: string;
}
