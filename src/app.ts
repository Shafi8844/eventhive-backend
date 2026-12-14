import express, { type Express, type Request, type Response } from 'express';
import { UserRouter } from './user/users.route';

const app: Express = express();

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    message:"Hello from eventhive",
    success:true,
    author:"Shafi"
  })
});

app.use('/api/v1/users',UserRouter);

export default app