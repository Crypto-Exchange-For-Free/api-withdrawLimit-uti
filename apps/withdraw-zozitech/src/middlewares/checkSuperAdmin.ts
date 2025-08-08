import { RequestCustom } from '@withdraw/shared';
import { Response, NextFunction } from 'express';
export function checkSuperAdmin(
  req: RequestCustom,
  res: Response,
  next: NextFunction
) {
  const { role } = req.session;
  if (role != 'superadmin') {
    return res.status(401).send({
      message: 'user not is superadmin',
    });
  }
  next();
}
