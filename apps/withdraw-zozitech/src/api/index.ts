import * as express from 'express';
import { fakeBarongJwtMiddleware, barongJwtMiddleware } from '../middlewares';
import { withdrawPublicRouter, WithdrawRouter } from '@withdraw/withdraw';
const router = express.Router();
const isDev = process.env.NODE_ENV === 'development';

router.use(
  '/private/withdrawLimit',
  isDev ? fakeBarongJwtMiddleware : barongJwtMiddleware,
  WithdrawRouter
);

router.use('/public/withdrawLimit', withdrawPublicRouter);

export default router;
