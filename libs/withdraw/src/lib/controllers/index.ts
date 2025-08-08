import {
  barongModel,
  kycModel,
  members,
  paypalModel,
  peatioModel,
  users,
  withdrawsPaypal,
} from '@withdraw/sequelize';
import { RequestCustom } from '@withdraw/shared';
import { Response } from 'express';
import { find, toNumber, toString } from 'lodash';
import * as moment from 'moment';
import NP, { minus, times } from 'number-precision';
import * as sequelize from 'sequelize';
import { Op } from 'sequelize';
NP.enableBoundaryChecking(false);

interface WithdrawTotal extends withdrawsPaypal {
  total_amount: number;
}
class WithdrawController {
  async getRemainsOfUser(req: RequestCustom, res: Response) {
    try {
      const { uid } = req.session;

      if (!uid) {
        throw new Error('uid is not defined');
      }
      const { level } = (await barongModel.users.findOne({
        where: { uid: uid },
      })) || {
        level: undefined,
      };

      if (!level) {
        throw new Error('level is not defined');
      }

      const { limit: max_withdraw } = (await kycModel.withdraw_limit.findOne({
        where: { level },
      })) || { max_withdraw: 0 };

      if (!max_withdraw) {
        throw new Error('max_withdraw is not defined');
      }

      const { id: member_id } = (await members.findOne({
        where: { uid },
      })) || { member_id: undefined };

      const TODAY_START = new Date().setHours(0, 0, 0, 0);
      const TODAY_END = new Date().setHours(23, 59, 59, 999);

      const withdrawsPeatio = (await peatioModel.withdraws
        .findAll({
          where: {
            member_id: member_id,
            aasm_state: {
              [Op.in]: ['succeed', 'skipped'],
            },
            created_at: {
              [Op.between]: [
                moment(TODAY_START).toDate(),
                moment(TODAY_END).toDate(),
              ],
            },
          },
          attributes: [
            'member_id',
            [sequelize.literal('SUM(sum)'), 'total_amount'],
            'currency_id',
          ],
          group: ['currency_id'],
        })
        .then((res) => res.map((item) => item.toJSON()))) as WithdrawTotal[];

      const paypalWithdraws = ((await paypalModel.withdraws
        .findOne({
          where: {
            member_id: member_id,
            aasm_state: {
              [Op.in]: ['succeed', 'skipped'],
            },
            created_at: {
              [Op.between]: [
                moment(TODAY_START).toDate(),
                moment(TODAY_END).toDate(),
              ],
            },
          },

          attributes: [
            'member_id',
            [sequelize.literal('SUM(amount + fee)'), 'total_amount'],
          ],
          group: ['member_id'],
        })
        .then((item) => item?.toJSON())) as WithdrawTotal) || {
        total_amount: 0,
      };

      const currencies = withdrawsPeatio.map((item) => item.currency_id);
      const prices = await peatioModel.currencies.findAll({
        where: {
          id: {
            [Op.in]: currencies,
          },
        },
        attributes: ['id', 'price'],
      });

      const total_amount = withdrawsPeatio.reduce((prev, currentValue) => {
        const { price } = find(prices, { id: currentValue.currency_id }) || {
          price: undefined,
        };
        if (!price) {
          throw new Error('price is not defined');
        }
        return NP.plus(prev, NP.times(currentValue.total_amount, price));
      }, 0);
      const remains = NP.minus(
        max_withdraw,
        toNumber(total_amount),
        paypalWithdraws.total_amount
      );
      return res.status(200).send({
        remains: remains,
        limit: max_withdraw,
      });
    } catch (error: any) {
      return res.status(500).send({
        message: 'get remains failed',
        error_message: error.message,
      });
    }
  }
  async checkingWithdraw(req: RequestCustom, res: Response) {
    try {
      const { uid } = req.session;
      const { currency_id, total_withdraw } = req.body;

      if (!uid) {
        throw new Error('uid is not defined');
      }
      const { level } = (await users.findOne({ where: { uid } })) || {
        level: undefined,
      };

      if (!level) {
        throw new Error('level is not defined');
      }

      const { limit: max_withdraw } = (await kycModel.withdraw_limit.findOne({
        where: { level },
      })) || { max_withdraw: 0 };

      if (!max_withdraw) {
        throw new Error('limit level is not defined');
      }

      const { id: member_id } = (await members.findOne({
        where: { uid },
      })) || { member_id: undefined };

      if (!member_id) {
        throw new Error('member_id is not defined');
      }
      const TODAY_START = new Date().setHours(0, 0, 0, 0);
      const TODAY_END = new Date().setHours(23, 59, 59, 999);
      const { price } = (await peatioModel.currencies.findOne({
        where: {
          id: toString(currency_id),
        },
      })) || { price: undefined };

      if (!price) {
        throw new Error(`Price ${currency_id} is not defined`);
      }
      const paypalWithdraws = ((await paypalModel.withdraws
        .findOne({
          where: {
            member_id: member_id,
            aasm_state: {
              [Op.in]: ['succeed', 'pending'],
            },
            created_at: {
              [Op.between]: [
                moment(TODAY_START).toDate(),
                moment(TODAY_END).toDate(),
              ],
            },
          },

          attributes: [
            'member_id',
            [sequelize.literal('SUM(amount + fee)'), 'total_amount'],
          ],
          group: ['member_id'],
        })
        .then((item) => item?.toJSON())) as WithdrawTotal) || {
        total_amount: 0,
      };
      const peatioWithdraws = (await peatioModel.withdraws
        .findAll({
          where: {
            member_id: member_id,
            aasm_state: {
              [Op.in]: ['succeed', 'skipped'],
            },
            created_at: {
              [Op.between]: [
                moment(TODAY_START).toDate(),
                moment(TODAY_END).toDate(),
              ],
            },
          },
          attributes: [
            'member_id',
            [sequelize.literal('SUM(sum)'), 'total_amount'],
            'currency_id',
          ],
          group: ['currency_id'],
        })
        .then((res) => res.map((item) => item.toJSON()))) as WithdrawTotal[];
      const currencies_withdraw = peatioWithdraws.map(
        (item) => item.currency_id
      );
      const prices = await peatioModel.currencies.findAll({
        where: {
          id: {
            [Op.in]: currencies_withdraw,
          },
        },
        attributes: ['id', 'price'],
      });

      const total_amount = peatioWithdraws.reduce((prev, currentValue) => {
        const { price } = find(prices, { id: currentValue.currency_id }) || {
          price: undefined,
        };
        if (!price) {
          throw new Error('price is not defined');
        }
        return NP.plus(prev, NP.times(currentValue.total_amount, price));
      }, 0);
      const remains = minus(
        max_withdraw,
        total_amount,
        times(total_withdraw, price),
        paypalWithdraws.total_amount
      );

      if (remains < 0) {
        return res.status(200).send({
          isEnough: false,
          message: `The total amount your withdrawn is over the limit today`,
        });
      }
      return res.status(200).send({
        isEnough: true,
        message: '',
      });
    } catch (err: any) {
      return res.status(500).send({
        message: err.message,
      });
    }
  }

  async getAllLimit(req: RequestCustom, res: Response) {
    try {
      const limit = await kycModel.withdraw_limit.findAll();
      return res.status(200).send({
        data: limit,
        message: 'get withdraw limit success',
      });
    } catch (error: any) {
      console.log(error.message);
      return res.status(500).send({
        message: 'get withdraw limit failed',
        data: 'server error',
      });
    }
  }
}

export default new WithdrawController();
