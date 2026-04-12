import { IsString, IsEmail, IsNotEmpty, IsNumber, IsEnum, IsOptional, IsDateString, IsBoolean, Min } from 'class-validator';
import { Role } from '../schemas/employe.schema';

export class CreateEmployeDto {
  @IsString()
  @IsNotEmpty()
  nom: string;

  @IsString()
  @IsNotEmpty()
  prenom: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  telephone: string;

  @IsString()
  @IsNotEmpty()
  poste: string;

  @IsEnum(Role)
  @IsOptional()
  role?: Role;

  @IsNumber()
  @Min(0)
  salaire: number;

  @IsDateString()
  dateEmbauche: string;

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
