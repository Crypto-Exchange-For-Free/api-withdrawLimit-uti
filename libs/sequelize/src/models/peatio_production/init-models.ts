import type { Sequelize } from 'sequelize';
import { currencies as _currencies } from './currencies';
import type {
  currenciesAttributes,
  currenciesCreationAttributes,
} from './currencies';
import { members as _members } from './members';
import type { membersAttributes, membersCreationAttributes } from './members';
import { withdraws as _withdraws } from './withdraws';
import type {
  withdrawsAttributes,
  withdrawsCreationAttributes,
} from './withdraws';

export {
  _currencies as currencies,
  _members as members,
  _withdraws as withdraws,
};

export type {
  currenciesAttributes,
  currenciesCreationAttributes,
  membersAttributes,
  membersCreationAttributes,
  withdrawsAttributes,
  withdrawsCreationAttributes,
};

export function initPeatioModels(sequelize: Sequelize) {
  const currencies = _currencies.initModel(sequelize);
  const members = _members.initModel(sequelize);
  const withdraws = _withdraws.initModel(sequelize);

  return {
    currencies: currencies,
    members: members,
    withdraws: withdraws,
  };
}
