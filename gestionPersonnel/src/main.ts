import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { eurekaClient } from './eureka-client';
import * as dns from 'node:dns';

async function bootstrap() {
  dns.setDefaultResultOrder('ipv4first');
  const app = await NestFactory.create(AppModule);

  // Validation globale des DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Préfixe global de l'API
  app.setGlobalPrefix('api');

  // CORS
  app.enableCors();

  const port = process.env.PORT || 8085;
  await app.listen(port);

  // Enregistrement sur Eureka
  const client = eurekaClient(port as number);
  client.start((error) => {
    console.log(error || 'Inscrit sur Eureka avec succès !');
  });

  console.log(`\n🚀 Application démarrée sur : http://localhost:${port}`);
  console.log(`📋 API Personnel     : http://localhost:${port}/api/personnel`);
  console.log(`📊 Statistiques      : http://localhost:${port}/api/personnel/stats`);
  console.log(`🗄️  Base de données  : mongodb://localhost:27017/gestion_personnel\n`);
}

bootstrap();
