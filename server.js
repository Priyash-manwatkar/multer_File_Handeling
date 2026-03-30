import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

import uploadRoute from './routes/uploadfile.route.js';

const app = express();
const port = 8080;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/uploadfile', uploadRoute);

app.listen(port, () => {
  console.log(`server is listening on port ${port}`);
});