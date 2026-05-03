import dotenv from 'dotenv';
import { app } from './src/app.js';
import { connectDB } from './src/config/database.js';
import http from 'http'
import { initSocket } from './src/sockets/server.socket.js';

dotenv.config();




const httpServer = http.createServer(app)
initSocket(httpServer)



// connect to MongoDB
connectDB();





// start the server
const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

