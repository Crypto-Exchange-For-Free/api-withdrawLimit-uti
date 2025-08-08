import { mysqlConfig } from '@withdraw/shared';
import { initKYCModels } from '../models';
import { setUpSequelize } from './init';

export const kycSequelize = setUpSequelize({
  database: mysqlConfig.kycDbName,
});

export const kycModel = initKYCModels(kycSequelize);

(async () => {
  try {
    await kycSequelize.authenticate();
    console.log(
      'Connection has been established successfully. - kyc_production'
    );
    await kycSequelize.sync();
  } catch (error) {
    console.error('Unable to connect to the database - kyc_production:', error);
  }
})();
