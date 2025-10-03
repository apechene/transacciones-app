import { WebSocketGateway, WebSocketServer, OnGatewayConnection } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';


@WebSocketGateway({ cors: { origin: '*' } })
export class WsGateway implements OnGatewayConnection {
@WebSocketServer() server: Server;


// Mapa de userId -> socketId (simple para MVP)
private clients = new Map<string, string>();


handleConnection(client: Socket) {
const userId = client.handshake.auth?.userId as string;
if (userId) {
this.clients.set(userId, client.id);
client.on('disconnect', () => this.clients.delete(userId));
}
}


notifyUser(userId: string, message: any) {
const socketId = this.clients.get(userId);
if (socketId) {
this.server.to(socketId).emit('notification', message);
}
}
}