import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { PersonnelService } from './personnel.service';
import { CreateEmployeDto } from './dto/create-employe.dto';
import { UpdateEmployeDto } from './dto/update-employe.dto';
import { Role } from './schemas/employe.schema';

import { Public } from 'nest-keycloak-connect';

@Controller('personnel')
@UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
export class PersonnelController {
  constructor(private readonly personnelService: PersonnelService) {}

  // ─── POST /personnel ─────────────────────────────────────────────────────────
  // Ajouter un employé
  @Public()
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createEmployeDto: CreateEmployeDto) {
    const employe = await this.personnelService.create(createEmployeDto);
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Employé créé avec succès.',
      data: employe,
    };
  }

  // ─── GET /personnel ──────────────────────────────────────────────────────────
  // Consulter la liste du personnel
  @Public()
  @Get()
  async findAll() {
    return this.personnelService.findAll();
  }

  // ─── GET /personnel/stats ─────────────────────────────────────────────────────
  // Statistiques du personnel
  @Get('stats')
  async getStats() {
    const stats = await this.personnelService.getStats();
    return {
      statusCode: HttpStatus.OK,
      message: 'Statistiques du personnel.',
      data: stats,
    };
  }

  // ─── GET /personnel/poste?poste=developpeur ───────────────────────────────────
  // Rechercher par poste
  @Get('poste')
  async findByPoste(@Query('q') poste: string) {
    const employes = await this.personnelService.findByPoste(poste);
    return {
      statusCode: HttpStatus.OK,
      message: `${employes.length} employé(s) trouvé(s) pour le poste "${poste}".`,
      data: employes,
    };
  }

  // ─── GET /personnel/role?role=admin ──────────────────────────────────────────
  // Filtrer le personnel par rôle
  @Get('role')
  async findByRole(@Query('q') role: Role) {
    const employes = await this.personnelService.findByRole(role);
    return {
      statusCode: HttpStatus.OK,
      message: `${employes.length} employé(s) trouvé(s) avec le rôle "${role}".`,
      data: employes,
    };
  }

  // ─── GET /personnel/recherche?q=dupont ───────────────────────────────────────
  // Rechercher par nom ou prénom
  @Get('recherche')
  async findByNom(@Query('q') search: string) {
    const employes = await this.personnelService.findByNom(search);
    return {
      statusCode: HttpStatus.OK,
      message: `${employes.length} employé(s) trouvé(s) pour la recherche "${search}".`,
      data: employes,
    };
  }

  // ─── GET /personnel/departement?q=informatique ───────────────────────────────
  // Filtrer par département
  @Get('departement')
  async findByDepartement(@Query('q') departement: string) {
    const employes = await this.personnelService.findByDepartement(departement);
    return {
      statusCode: HttpStatus.OK,
      message: `${employes.length} employé(s) dans le département "${departement}".`,
      data: employes,
    };
  }

  // ─── GET /personnel/:id ───────────────────────────────────────────────────────
  // Rechercher un employé par ID
  @Get(':id')
  async findById(@Param('id') id: string) {
    const employe = await this.personnelService.findById(id);
    return {
      statusCode: HttpStatus.OK,
      message: 'Employé trouvé.',
      data: employe,
    };
  }

  // ─── PUT /personnel/:id ───────────────────────────────────────────────────────
  // Modifier les informations d'un employé
  @Public()
  @Put(':id')
  async update(@Param('id') id: string, @Body() updateEmployeDto: UpdateEmployeDto) {
    const employe = await this.personnelService.update(id, updateEmployeDto);
    return {
      statusCode: HttpStatus.OK,
      message: 'Employé mis à jour avec succès.',
      data: employe,
    };
  }

  // ─── DELETE /personnel/:id ────────────────────────────────────────────────────
  // Supprimer un employé
  @Delete(':id')
  async remove(@Param('id') id: string) {
    const result = await this.personnelService.remove(id);
    return {
      statusCode: HttpStatus.OK,
      ...result,
    };
  }
}
