import { Injectable, NotFoundException, ConflictException, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Employe, EmployeDocument, Role } from './schemas/employe.schema';
import { CreateEmployeDto } from './dto/create-employe.dto';
import { UpdateEmployeDto } from './dto/update-employe.dto';

@Injectable()
export class PersonnelService {
  constructor(
    @InjectModel(Employe.name) private employeModel: Model<EmployeDocument>,
    @Inject('PERSONNEL_SERVICE') private readonly client: ClientProxy,
  ) {}

  // ─── CRÉER UN EMPLOYÉ ───────────────────────────────────────────────────────
  async create(createEmployeDto: CreateEmployeDto): Promise<Employe> {
    const existant = await this.employeModel.findOne({ email: createEmployeDto.email });
    if (existant) {
      throw new ConflictException(`Un employé avec l'email "${createEmployeDto.email}" existe déjà.`);
    }
    const nouvelEmploye = new this.employeModel(createEmployeDto);
    const result = await nouvelEmploye.save();
    
    // Notification Asynchrone
    this.client.emit('personnel_created', result);
    
    return result;
  }

  // ─── CONSULTER TOUT LE PERSONNEL ────────────────────────────────────────────
  async findAll(): Promise<Employe[]> {
    return this.employeModel.find().sort({ nom: 1 }).exec();
  }

  // ─── RECHERCHER PAR ID ──────────────────────────────────────────────────────
  async findById(id: string): Promise<Employe> {
    const employe = await this.employeModel.findById(id).exec();
    if (!employe) {
      throw new NotFoundException(`Employé avec l'ID "${id}" introuvable.`);
    }
    return employe;
  }

  // ─── RECHERCHER PAR POSTE ───────────────────────────────────────────────────
  async findByPoste(poste: string): Promise<Employe[]> {
    const employes = await this.employeModel
      .find({ poste: { $regex: poste, $options: 'i' } })
      .sort({ nom: 1 })
      .exec();
    if (!employes.length) {
      throw new NotFoundException(`Aucun employé trouvé pour le poste "${poste}".`);
    }
    return employes;
  }

  // ─── FILTRER PAR RÔLE ────────────────────────────────────────────────────────
  async findByRole(role: Role): Promise<Employe[]> {
    const employes = await this.employeModel
      .find({ role })
      .sort({ nom: 1 })
      .exec();
    if (!employes.length) {
      throw new NotFoundException(`Aucun employé trouvé avec le rôle "${role}".`);
    }
    return employes;
  }

  // ─── RECHERCHER PAR NOM OU PRÉNOM ───────────────────────────────────────────
  async findByNom(search: string): Promise<Employe[]> {
    return this.employeModel
      .find({
        $or: [
          { nom: { $regex: search, $options: 'i' } },
          { prenom: { $regex: search, $options: 'i' } },
        ],
      })
      .sort({ nom: 1 })
      .exec();
  }

  // ─── FILTRER PAR DÉPARTEMENT ─────────────────────────────────────────────────
  async findByDepartement(departement: string): Promise<Employe[]> {
    return this.employeModel
      .find({ departement: { $regex: departement, $options: 'i' } })
      .sort({ nom: 1 })
      .exec();
  }

  // ─── MODIFIER UN EMPLOYÉ ────────────────────────────────────────────────────
  async update(id: string, updateEmployeDto: UpdateEmployeDto): Promise<Employe> {
    if (updateEmployeDto.email) {
      const existant = await this.employeModel.findOne({
        email: updateEmployeDto.email,
        _id: { $ne: id },
      });
      if (existant) {
        throw new ConflictException(`L'email "${updateEmployeDto.email}" est déjà utilisé.`);
      }
    }

    const employe = await this.employeModel
      .findByIdAndUpdate(id, { $set: updateEmployeDto }, { new: true, runValidators: true })
      .exec();

    if (!employe) {
      throw new NotFoundException(`Employé avec l'ID "${id}" introuvable.`);
    }
    return employe;
  }

  // ─── SUPPRIMER UN EMPLOYÉ ───────────────────────────────────────────────────
  async remove(id: string): Promise<{ message: string }> {
    const employe = await this.employeModel.findByIdAndDelete(id).exec();
    if (!employe) {
      throw new NotFoundException(`Employé avec l'ID "${id}" introuvable.`);
    }
    return { message: `Employé "${employe.prenom} ${employe.nom}" supprimé avec succès.` };
  }

  // ─── STATISTIQUES DU PERSONNEL ──────────────────────────────────────────────
  async getStats(): Promise<any> {
    const total = await this.employeModel.countDocuments();
    const actifs = await this.employeModel.countDocuments({ actif: true });
    const parRole = await this.employeModel.aggregate([
      { $group: { _id: '$role', count: { $sum: 1 } } },
    ]);
    const parDepartement = await this.employeModel.aggregate([
      { $group: { _id: '$departement', count: { $sum: 1 } } },
    ]);

    return {
      total,
      actifs,
      inactifs: total - actifs,
      parRole,
      parDepartement,
    };
  }
}
