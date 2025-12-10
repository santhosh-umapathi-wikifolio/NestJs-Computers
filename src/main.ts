import { NestFactory } from '@nestjs/core';
import { ComputerModule } from './computer/computer.module';


async function bootstrap() {
  const app = await NestFactory.create(ComputerModule);
  await app.listen(process.env.PORT ?? 4000);
}

bootstrap().then(() => {
  console.log(`Application is running on: ${process.env.PORT ?? 4000}`);
}).catch((err) => {
  console.error('Error during application bootstrap', err);
});


