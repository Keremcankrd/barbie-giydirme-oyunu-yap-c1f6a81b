import winston from 'winston';

// PII bilgileri asla loglanmaz
const logFormat = winston.format.printf(({ level, message, timestamp, ...metadata }) => {
  let msg = `[${timestamp}] [${level.toUpperCase()}]: ${message} `;
  if (Object.keys(metadata).length > 0) {
    // Şifre ve token'ları maskele
    const safeMeta = { ...metadata };
    if (safeMeta.password) safeMeta.password = '***';
    if (safeMeta.token) safeMeta.token = '***';
    msg += JSON.stringify(safeMeta);
  }
  return msg;
});

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.json() // Production için makine okunabilir JSON loglar
  ),
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(winston.format.colorize(), logFormat),
    }),
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});
