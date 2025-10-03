import { io, Socket } from 'socket.io-client'


let socket: Socket | null = null


export function getSocket(userId?: string) {
if (!socket && userId) {
socket = io(import.meta.env.VITE_API_URL || 'http://localhost:3000', {
auth: { userId },
})
}
return socket
}


export function disconnectSocket() {
if (socket) {
socket.disconnect()
socket = null
}
}