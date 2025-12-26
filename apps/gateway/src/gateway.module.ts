import { Module, MiddlewareConsumer } from '@nestjs/common';
import { GatewayController } from './gateway.controller';
import { GatewayService } from './gateway.service';
import { TcpRouterMiddleware } from './common/middleware/tcp-router.middleware';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [GatewayController],
  providers: [GatewayService],
})
export class GatewayModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(TcpRouterMiddleware).forRoutes('*');
  }
}
