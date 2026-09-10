 import dotenv from "dotenv"
dotenv.config();
import app from './src/app.js';

import ConnectDB from './src/DB/db.js';


import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './src/config/swagger.js';




ConnectDB();

app.use("/api-docs",swaggerUi.serve,swaggerUi.setup(swaggerSpec))

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});

