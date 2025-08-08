import * as express from 'express';
import WithdrawController from '../controllers';
const WithdrawRouter = express.Router();
WithdrawRouter.get('/remains', WithdrawController.getRemainsOfUser);
WithdrawRouter.post('/checking', WithdrawController.checkingWithdraw);

const withdrawPublicRouter = express.Router();
withdrawPublicRouter.get('/limit', WithdrawController.getAllLimit);
export { WithdrawRouter, withdrawPublicRouter };
