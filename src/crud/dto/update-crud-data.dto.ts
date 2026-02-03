import { PartialType } from '@nestjs/mapped-types';
import { CreateCrudDataDto } from './create-crud-data.dto';

// PartialType을 사용하면 Create DTO의 모든 필드를 선택적으로 만들어줍니다.
export class UpdateCrudDataDto extends PartialType(CreateCrudDataDto) {}