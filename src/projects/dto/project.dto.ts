import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsString, IsOptional, IsIn } from 'class-validator';

export class CreateProjectDto {
  @ApiProperty({
    example: 'My Awesome Project',
    description: 'Project name',
  })
  @IsString()
  name: string;

  @ApiProperty({
    example: 'This is a description of my project',
    description: 'Project description',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 'active',
    description: 'Project status',
    enum: ['active', 'completed', 'archived'],
    default: 'active',
  })
  @IsOptional()
  @IsIn(['active', 'completed', 'archived'])
  status?: string;
}

export class UpdateProjectDto extends PartialType(CreateProjectDto) {
  @ApiProperty({
    example: 'Updated Project Name',
    description: 'Project name',
    required: false,
  })
  @IsOptional()
  @IsString()
  name?: string;

  @ApiProperty({
    example: 'Updated project description',
    description: 'Project description',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({
    example: 'completed',
    description: 'Project status',
    enum: ['active', 'completed', 'archived'],
    required: false,
  })
  @IsOptional()
  @IsIn(['active', 'completed', 'archived'])
  status?: string;
}