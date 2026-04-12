import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PersonnelController } from './personnel.controller';
import { PersonnelService } from './personnel.service';
import { Employe, EmployeSchema } from './schemas/employe.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Employe.name, schema: EmployeSchema }]),
    ClientsModule.register([
      {
        name: 'PERSONNEL_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'],
          queue: 'personnel_queue',
          queueOptions: {
            durable: true,
          },
        },
      },
    ]),
  ],
  controllers: [PersonnelController],
  providers: [PersonnelService],
  exports: [PersonnelService],
})
export class PersonnelModule {}
