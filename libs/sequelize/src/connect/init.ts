import { mysqlConfig } from '@withdraw/shared';
import { Options, Sequelize } from 'sequelize';

export const setUpSequelize = (options: Options = {}) => {
  const sequelize = new Sequelize({
    host: mysqlConfig.hostMysql,
    port: +mysqlConfig.portMysql,
    username: mysqlConfig.userMysql,
    password: mysqlConfig.passMysql,
    dialect: 'mysql',
    logging: false,
    ...options,
  });

  return sequelize;
};
