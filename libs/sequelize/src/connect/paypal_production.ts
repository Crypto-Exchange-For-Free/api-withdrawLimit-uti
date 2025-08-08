import { mysqlConfig } from '@withdraw/shared';
import { initPaypalModels } from '../models';
import { setUpSequelize } from './init';

export const paypalSequelize = setUpSequelize({
    database: mysqlConfig.paypalDbName,
});

export const paypalModel = initPaypalModels(paypalSequelize);

(async () => {
    try {
        await paypalSequelize.authenticate();
        console.log(
            'Connection has been established successfully. - paypal_production'
        );
        await paypalSequelize.sync();
    } catch (error) {
        console.error(
            'Unable to connect to the database - paypal_production:',
            error
        );
    }
})();
