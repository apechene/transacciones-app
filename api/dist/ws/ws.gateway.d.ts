import { OnGatewayConnection } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class WsGateway implements OnGatewayConnection {
    server: Server;
    private clients;
    handleConnection(client: Socket): void;
    notifyUser(userId: string, message: any): void;
}
