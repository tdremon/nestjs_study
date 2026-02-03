import { Injectable } from '@nestjs/common';
import { CrudService } from './crud/crud.service';

@Injectable()
export class AppService {
  constructor(private readonly crudService: CrudService) {}

  getHello(): string {
    const crudInfo: string = this.crudService.getInfo(); // Example usage of CrudService
    return crudInfo + 'Hello World!';
  }
}
