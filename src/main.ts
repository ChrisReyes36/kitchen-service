import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: ['amqp://guest:guest@localhost:5672'],
        queue: 'kitchen_queue',
        queueOptions: { durable: process.env.NODE_ENV === 'production' },
      },
    },
  );
  const logger = new Logger('Bootstrap');

  await app.listen();
  logger.log('Kitchen service is listening on kitchen_queue');
}
void bootstrap();
