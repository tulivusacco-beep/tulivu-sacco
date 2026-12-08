// Tulivu SACCO API — environment configuration
require('dotenv').config();
module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '4000', 10),

  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    database: process.env.DB_NAME || 'digital_sacco',
    user: process.env.DB_USER || 'sacco_app',
    password: process.env.DB_PASSWORD || '',
  },

  jwt: {
    secret: process.env.JWT_SECRET || 'sacco-dev-secret-change-me',
    accessExpiry: '15m',
    refreshExpiry: '7d',
  },

  mfa: {
    issuer: 'TulivuSACCO',
    secret: process.env.MFA_SECRET || '',
  },

  mpesa: {
    provider: process.env.MPESA_PROVIDER || 'daraja',
    baseUrl: process.env.MPESA_BASE_URL || 'https://api.safaricom.co.ke',
    consumerKey: process.env.MPESA_CONSUMER_KEY || '',
    consumerSecret: process.env.MPESA_CONSUMER_SECRET || '',
    shortcode: process.env.MPESA_SHORTCODE || '174379',
    passkey: process.env.MPESA_PASSKEY || '',
    callbackUrl: process.env.MPESA_CALLBACK_URL || '',
    phoneNumber: process.env.MPESA_PHONE || '0758075850',
    transactionType: process.env.MPESA_TRANSACTION_TYPE || 'CustomerPayBill',
  },

  app: {
    name: 'Tulivu SACCO',
    sharePriceKes: parseFloat(process.env.SHARE_PRICE_KES || '0.50'),
    minShareContributionKes: parseFloat(process.env.MIN_SHARE_CONTRIBUTION_KES || '100'),
    minInitialSubscriptionShares: parseInt(process.env.MIN_INITIAL_SUBSCRIPTION_SHARES || '200', 10),
  },
};
