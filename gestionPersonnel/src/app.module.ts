import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PersonnelModule } from './personnel/personnel.module';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/gestion_personnel'),
    PersonnelModule,
  ],
})
export class AppModule {}
