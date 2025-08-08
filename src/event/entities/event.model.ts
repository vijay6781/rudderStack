import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  Unique,
  Index,
} from 'sequelize-typescript';
import { v4 as uuidv4 } from 'uuid';

export const ALLOWED_EVENT_TYPES = [
  'track',
  'identify',
  'alias',
  'screen',
  'page',
];

@Table({
  tableName: 'events',
  timestamps: true,
  paranoid: false,
})
export class Event extends Model<Event> {
  @PrimaryKey
  @Default(uuidv4)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare id: string;

  @Index
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  name: string;

  @Index
  @Column({
    type: DataType.ENUM(...ALLOWED_EVENT_TYPES),
    allowNull: false,
  })
  type: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  description: string;

  @Unique('unique_name_type')
  @Column({
    type: DataType.STRING,
    allowNull: false,
    field: 'name_type_key',
    set(this: Event) {
      this.setDataValue(
        'nameTypeKey',
        `${this.name?.trim()}__${this.type?.trim()}`,
      );
    },
  })
  nameTypeKey: string;
}
