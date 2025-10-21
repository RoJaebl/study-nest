import { IsArray, IsNumber, IsString } from 'class-validator';

export class CreatemovieDto {
  @IsString()
  readonly title: string;
  @IsNumber()
  readonly year: number;
  @IsArray({ each: true })
  readonly genres: string[];
}
