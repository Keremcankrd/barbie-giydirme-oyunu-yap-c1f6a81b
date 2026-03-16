import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { logger } from './utils/logger';

const app = express();
const PORT = process.env.PORT || 3000;

// 1. GÜVENLİK: Helmet.js ile eksik HTTP header'ları tamamlandı
app.use(helmet());

// 2. GÜVENLİK: Explicit CORS (Wildcard yasak!)
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

// 3. GÜVENLİK: Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 dakika
  max: 100, // Her IP için 100 istek
  message: { error: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api/', limiter);

app.use(express.json({ limit: '10kb' })); // Payload size limit

// 4. PRODUCTION: Log middleware
app.use((req, res, next) => {
  logger.info(`Incoming Request`, { method: req.method, path: req.path, ip: req.ip });
  next();
});

// 5. PRODUCTION: Health Check (Load balancer ve Docker healthcheck için)
app.get('/health', (req, res) => {
  // DB status check buraya eklenecek
  res.status(200).json({ status: 'ok', uptime: process.uptime(), timestamp: Date.now() });
});

const server = app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT} in ${process.env.NODE_ENV} mode`);
});

// 6. PRODUCTION: Graceful Shutdown
const shutdown = () => {
  logger.info('Graceful shutdown initiated. Refusing new requests...');
  server.close((err) => {
    if (err) {
      logger.error('Shutdown error', { error: err });
      process.exit(1);
    }
    // DB bağlantısını kapat: await db.close();
    logger.info('Closed out remaining connections.');
    process.exit(0);
  });

  // Maksimum bekleme süresi (10 saniye)
  setTimeout(() => {
    logger.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
