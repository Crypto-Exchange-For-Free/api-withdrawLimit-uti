import { mysqlConfig } from '@withdraw/shared';
import { initPeatioModels } from '../models';
import { setUpSequelize } from './init';

export const peatioSequelize = setUpSequelize({
  database: mysqlConfig.peatioDbName,
});

export const peatioModel = initPeatioModels(peatioSequelize);

(async () => {
  try {
    await peatioSequelize.authenticate();
    console.log(
      'Connection has been established successfully. - peatio_production'
    );
    await peatioSequelize.sync();
  } catch (error) {
    console.error(
      'Unable to connect to the database - peatio_production:',
      error
    );
  }
})();
