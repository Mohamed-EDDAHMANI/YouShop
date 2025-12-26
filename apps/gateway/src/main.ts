import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.module';

async function bootstrap() {
  const app = await NestFactory.create(GatewayModule);
  await app.listen(Number(process.env.PORT) || 3000);
  console.log('Gateway running on http://localhost:3000 hello --');
}
bootstrap();
