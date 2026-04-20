import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PersonnelModule } from './personnel/personnel.module';
import { 
  KeycloakConnectModule, 
  ResourceGuard, 
  RoleGuard, 
  AuthGuard,
  TokenValidation
} from 'nest-keycloak-connect';
import { APP_GUARD } from '@nestjs/core';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/gestion_personnel'),
    PersonnelModule,
    
    // Configuration Keycloak (Port 9010)
    KeycloakConnectModule.register({
      authServerUrl: 'http://localhost:9010',
      realm: 'Microservice',
      clientId: 'microservice-client',
      secret: '', // Client public
      tokenValidation: TokenValidation.OFFLINE, // Validation locale pour éviter les erreurs 403 d'introspection
    }),
  ],
  providers: [
    // Guards globaux pour sécuriser tous les endpoints
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: ResourceGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RoleGuard,
    },
  ],
})
export class AppModule {}
