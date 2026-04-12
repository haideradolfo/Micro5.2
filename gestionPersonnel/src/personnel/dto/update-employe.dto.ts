import { IsString, IsEmail, IsNumber, IsEnum, IsOptional, IsDateString, IsBoolean, Min } from 'class-validator';
import { Role } from '../schemas/employe.schema';

export class UpdateEmployeDto {
  @IsString()
  @IsOptional()
  nom?: string;

  @IsString()
  @IsOptional()
  prenom?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  telephone?: string;

  @IsString()
  @IsOptional()
  poste?: string;

  @IsEnum(Role)
  @IsOptional()
  role?: Role;

  @IsNumber()
  @Min(0)
  @IsOptional()
  salaire?: number;

  @IsDateString()
  @IsOptional()
  dateEmbauche?: string;

  @IsString()
  @IsOptional()
  departement?: string;

  @IsBoolean()
  @IsOptional()
  actif?: boolean;

  @IsString()
  @IsOptional()
  adresse?: string;
}
