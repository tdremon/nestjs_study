import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe} from '@nestjs/common';
import { CrudService } from './crud.service';
import { CreateCrudDataDto } from './dto/create-crud-data.dto';
import { UpdateCrudDataDto } from './dto/update-crud-data.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { CrudData } from './entities/crud-data.entity';

@Controller('crud')
export class CrudController {
  constructor(private readonly crudService: CrudService) {}

  @Post()
  @ApiOperation({ summary: '데이터 생성', description: '새로운 데이터를 생성합니다.' })
  @ApiResponse({ status: 201, description: '성공적으로 생성됨.', type: CrudData })
  @ApiResponse({ status: 400, description: '잘못된 요청 파라미터.' })
  create(@Body() createCrudDataDto: CreateCrudDataDto) {
    return this.crudService.create(createCrudDataDto);
  }

  @Get()
  @ApiOperation({ summary: '모든 데이터 조회', description: '저장된 모든 데이터를 조회합니다.' })
  @ApiResponse({ status: 200, description: '성공', type: [CrudData] })
  findAll() {
    return this.crudService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.crudService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() updateCrudDataDto: UpdateCrudDataDto) {
    return this.crudService.update(id, updateCrudDataDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.crudService.remove(id);
  }

  @Get('/hello')
  getHello(): string {
    return this.crudService.getInfo();
  }
}
