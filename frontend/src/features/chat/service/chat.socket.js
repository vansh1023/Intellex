import { io } from 'socket.io-client'

const initializeSocketConnection = () => {
    const socket = io("http://localhost:3000", {
        withCredentials: true
    })

    socket.on("connect", () => {
        console.log("connected to Socket.Io server")
    })
}

export default initializeSocketConnection