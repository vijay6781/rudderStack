import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { sequelizeConfig } from './database/sequelize.config';
import { EventModule } from './event/event.module';

@Module({
  imports: [SequelizeModule.forRoot(sequelizeConfig), EventModule],
})
export class AppModule {}
