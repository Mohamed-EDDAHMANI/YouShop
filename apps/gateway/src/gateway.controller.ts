import { Controller, All, Req, UseGuards, Get } from '@nestjs/common';
import { ClientProxyFactory, Transport } from '@nestjs/microservices';
import { lastValueFrom } from 'rxjs';
import { GatewayService } from './gateway.service';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { RolesGuard } from './auth/roles.guard';

@Controller()
export class GatewayController {
  constructor(private readonly gatewayService: GatewayService) { }

  @Get()
  getHealth() {
    return { message: 'Gateway is running ....', timestamp: new Date().toISOString() };
  }

  @All(':service/*')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async forward(@Req() req: any) {
    const { port, pattern } = req.tcpTarget;

    let client = this.gatewayService.clients.get(port);
    if (!client) {
      client = ClientProxyFactory.create({
        transport: Transport.TCP,
        options: { port },
      });
      this.gatewayService.clients.set(port, client);
    }

    return await lastValueFrom(
      client.send(
        { cmd: pattern },
        {
          body: req.body,
          headers: req.headers,
          user: req.user ?? null,
        },
      ),
    );
  }
}
