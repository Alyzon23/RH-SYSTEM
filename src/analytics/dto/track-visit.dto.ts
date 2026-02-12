import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class TrackVisitDto {
  @IsString()
  @IsNotEmpty()
  page: string;

  @IsString()
  @IsOptional()
  referrer?: string;
}
