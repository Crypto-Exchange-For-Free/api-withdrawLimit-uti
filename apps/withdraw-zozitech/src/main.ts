import * as express from 'express';
import * as cors from 'cors';
import ApiRouter from './api';
import * as dotenv from 'dotenv';
import { barongJwtMiddleware, fakeBarongJwtMiddleware } from './middlewares';

const app = express();
dotenv.config();
app.use(cors());
app.use(
  express.json({
    limit: '50mb',
  })
);
app.use(express.urlencoded({ extended: false }));

app.use('/api', ApiRouter);

const port = process.env.PORT || 4000;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
});
server.on('error', console.error);
