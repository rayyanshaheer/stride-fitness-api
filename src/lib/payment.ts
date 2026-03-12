import { env } from '../config/env';
import { ServiceUnavailableError } from '../utils/errors';

export function ensureStripeConfigured() {
  if (!env.STRIPE_SECRET_KEY) {
    throw new ServiceUnavailableError('Stripe payments');
  }
}

export function ensurePayPalConfigured() {
  if (!env.PAYPAL_CLIENT_ID || !env.PAYPAL_CLIENT_SECRET) {
    throw new ServiceUnavailableError('PayPal payments');
  }
}

export function isPaymentsEnabled(): boolean {
  return !!(env.STRIPE_SECRET_KEY || env.PAYPAL_CLIENT_ID);
}
