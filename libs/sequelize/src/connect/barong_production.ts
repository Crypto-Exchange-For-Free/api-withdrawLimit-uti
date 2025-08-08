import { mysqlConfig } from '@withdraw/shared';
import { initBarongModels } from '../models';
import { setUpSequelize } from './init';

export const barongSequelize = setUpSequelize({
  database: mysqlConfig.barongDbName,
});

export const barongModel = initBarongModels(barongSequelize);

(async () => {
  try {
    await barongSequelize.authenticate();
    console.log(
      'Connection has been established successfully. - barong_production'
    );
    await barongSequelize.sync();
  } catch (error) {
    console.error(
      'Unable to connect to the database - barong_production:',
      error
    );
  }
})();
