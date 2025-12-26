import { Injectable } from '@nestjs/common';

@Injectable()
export class GatewayService {
  clients: Map<number, any> = new Map(); // cache TCP clients
}
