import { IsEmpty, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { IsNull } from 'typeorm';
export class ValidateTokenDTO {
  @IsOptional()
  @IsString()
  token!: string | null;
}
