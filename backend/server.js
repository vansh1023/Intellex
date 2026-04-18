import dotenv from 'dotenv';
import { app } from './src/app.js';
import { connectDB } from './src/config/database.js';
import { testAi } from './src/services/ai.service.js';

dotenv.config();



// connect to MongoDB
connectDB();


testAi()



// start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });

