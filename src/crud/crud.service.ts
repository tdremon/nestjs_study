import { Injectable, NotFoundException  } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CrudData } from './entities/crud-data.entity';
import { CreateCrudDataDto } from './dto/create-crud-data.dto';
import { UpdateCrudDataDto } from './dto/update-crud-data.dto';
import { CrudDataType } from './crud-type/crud-type';

@Injectable()
export class CrudService {
    constructor(
        @InjectRepository(CrudData)
        private readonly crudDataRepository: Repository<CrudData>,
    ) {}

    // CREATE
    async create(createCrudDataDto: CreateCrudDataDto): Promise<CrudData> {
        const newData = this.crudDataRepository.create(createCrudDataDto);
        return await this.crudDataRepository.save(newData);
    }

    // READ All
    async findAll(): Promise<CrudData[]> {
        return await this.crudDataRepository.find();
    }

    // READ One
    async findOne(ID: number): Promise<CrudData> {
        const result = await this.crudDataRepository.findOneBy({ ID });
        if (!result) {
        throw new NotFoundException(`ID가 '${ID}'인 데이터를 찾을 수 없습니다.`);
        }
        return result;
    }

    // UPDATE
    async update(ID: number, updateCrudDataDto: UpdateCrudDataDto): Promise<CrudData> {
        const targetData = await this.findOne(ID); // findOne 재사용으로 not found 처리
        // DTO의 내용으로 기존 엔티티를 업데이트
        Object.assign(targetData, updateCrudDataDto);
        return await this.crudDataRepository.save(targetData);
    }

    // DELETE
    async remove(ID: number): Promise<void> {
        const result = await this.crudDataRepository.delete(ID);
        if (result.affected === 0) {
        throw new NotFoundException(`ID가 '${ID}'인 데이터를 찾을 수 없습니다.`);
        }
    }

    public getInfo(): string {
        return 'Crud Service Info';
    }

    public postData(data: CrudDataType): string {
        // Logic to handle data posting
        return 'Data posted successfully';
    }
}
