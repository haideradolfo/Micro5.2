import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type EmployeDocument = Employe & Document;

export enum Role {
  ADMIN = 'admin',
  MANAGER = 'manager',
  EMPLOYE = 'employe',
  STAGIAIRE = 'stagiaire',
  DIRECTEUR = 'directeur',
}

@Schema({ timestamps: true, collection: 'personnel' })
export class Employe {
  @Prop({ required: true, trim: true })
  nom: string;

  @Prop({ required: true, trim: true })
  prenom: string;

  @Prop({ required: true, unique: true, trim: true })
  email: string;

  @Prop({ required: true, trim: true })
  telephone: string;

  @Prop({ required: true, trim: true })
  poste: string;

  @Prop({ required: true, enum: Role, default: Role.EMPLOYE })
  role: Role;

  @Prop({ required: true })
  salaire: number;

  @Prop({ required: true })
  dateEmbauche: Date;

  @Prop({ trim: true })
  departement: string;

  @Prop({ default: true })
  actif: boolean;

  @Prop({ trim: true })
  adresse: string;
}

export const EmployeSchema = SchemaFactory.createForClass(Employe);
