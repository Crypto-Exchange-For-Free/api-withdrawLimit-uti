import type { Sequelize } from "sequelize";
import { withdrawsPaypal as _withdraws } from "./withdraws";
import type { withdrawsPaypalAttributes, withdrawsPaypalCreationAttributes } from "./withdraws";

export {
  _withdraws as withdrawsPaypal,
};

export type {
  withdrawsPaypalAttributes,
  withdrawsPaypalCreationAttributes
}
export function initPaypalModels(sequelize: Sequelize) {
  const withdraws = _withdraws.initModel(sequelize);
  return {
    withdraws: withdraws,
  };
}
