import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CrudService } from './crud.service';
import { CrudController } from './crud.controller';
import { CrudData } from './entities/crud-data.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CrudData])],
  controllers: [CrudController],
  providers: [CrudService],
  exports: [CrudService],
})
export class CrudModule {}
