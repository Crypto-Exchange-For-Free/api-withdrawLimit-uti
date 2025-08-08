import type { Sequelize } from 'sequelize';
import { withdraw_limit as _withdraw_limit } from './withdraw_limit';
import type {
  withdraw_limitAttributes,
  withdraw_limitCreationAttributes,
} from './withdraw_limit';

export { _withdraw_limit as withdraw_limit };

export type { withdraw_limitAttributes, withdraw_limitCreationAttributes };

export function initKYCModels(sequelize: Sequelize) {
  const withdraw_limit = _withdraw_limit.initModel(sequelize);

  return {
    withdraw_limit: withdraw_limit,
  };
}
