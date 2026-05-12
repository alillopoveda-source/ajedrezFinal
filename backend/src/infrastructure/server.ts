import express from 'express';
import cors from 'cors';
import { router as gameRouter } from './controllers/GameController';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.use('/api', gameRouter);

app.listen(port, () => {
  console.log(`♟️ Backend de Ajedrez escuchando en http://localhost:${port}`);
});
