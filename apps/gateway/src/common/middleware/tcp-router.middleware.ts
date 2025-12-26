import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class TcpRouterMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    if (req.originalUrl === '/') {
      return next();
    }

    const [, serviceSegment, resource, action] = req.originalUrl.split('/');
    const match = serviceSegment?.match(/^s(\d+)$/);

    if (!match) {
      return res.status(400).json({ message: 'Invalid service prefix' });
    }

    req['tcpTarget'] = {
      port: Number(`300${match[1]}`),
      pattern: `${resource}.${action}`, // e.g., auth.login
    };

    next();
  }
}
