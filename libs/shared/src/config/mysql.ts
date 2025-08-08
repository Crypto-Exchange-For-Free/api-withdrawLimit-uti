export const mysqlConfig = {
  hostMysql: process.env.DATABASE_HOST,
  portMysql: process.env.DATABASE_PORT || '3306',
  userMysql: process.env.DATABASE_USER,
  passMysql: process.env.DATABASE_PASS,
  kycDbName: 'kyc_production',
  barongDbName: 'barong_production',
  peatioDbName: 'peatio_production',
  paypalDbName: 'paypal_production',
};
