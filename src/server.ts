import express, { type Express, type Request, type Response } from 'express';
import config from './config';

const app: Express = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello from event hive!');
});

app.listen(config.port);