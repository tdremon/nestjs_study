import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ name: 't_crud_data' }) // 실제 DB 테이블 이름과 매핑
export class CrudData {
  @PrimaryGeneratedColumn() // PK, Auto Increment
  ID: number;

  @Column({ type: 'varchar', length: 20, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  description: string;
}