import app from './app';
import { env } from './config/env';

const PORT = env.PORT;

app.listen(PORT, () => {
  console.info(`🏃 Stride Fitness API running on port ${PORT}`);
  console.info(`   Environment: ${env.NODE_ENV}`);
  console.info(`   Health check: http://localhost:${PORT}/health`);

  // Log optional service status
  if (!env.STRIPE_SECRET_KEY) console.info('   💳 Stripe: not configured (payments disabled)');
  if (!env.RESEND_API_KEY) console.info('   📧 Email: not configured (emails logged to console)');
  if (!env.REDIS_URL) console.info('   🗃️  Cache: in-memory (Redis not configured)');
});
