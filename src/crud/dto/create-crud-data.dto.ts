import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

export class CreateCrudDataDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  @ApiProperty({
    description: '이름',
    required: true,
    example: '홍길동',
  })
  name: string;

  @IsString()
  @IsOptional() // description은 선택값이므로 IsOptional 사용
  @MaxLength(200)
  @ApiProperty({ description: '설명', example: '예시 설명', required: false })
  description?: string;
}