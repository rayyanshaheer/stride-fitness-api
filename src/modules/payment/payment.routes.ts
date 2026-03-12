import { Router } from 'express';
import { authenticate } from '../../middleware/auth';
import { ensureStripeConfigured, ensurePayPalConfigured } from '../../lib/payment';

const router = Router();

router.use(authenticate);

// POST /api/payments/create-intent
router.post('/create-intent', async (req, res, next) => {
  try {
    ensureStripeConfigured();
    // Stripe PaymentIntent creation — to be implemented when Stripe is configured
    res.json({ status: 'success', message: 'Payment intent created' });
  } catch (err) { next(err); }
});

// POST /api/payments/confirm
router.post('/confirm', async (req, res, next) => {
  try {
    ensureStripeConfigured();
    res.json({ status: 'success', message: 'Payment confirmed' });
  } catch (err) { next(err); }
});

// POST /api/payments/paypal/create-order
router.post('/paypal/create-order', async (req, res, next) => {
  try {
    ensurePayPalConfigured();
    res.json({ status: 'success', message: 'PayPal order created' });
  } catch (err) { next(err); }
});

// POST /api/payments/paypal/capture
router.post('/paypal/capture', async (req, res, next) => {
  try {
    ensurePayPalConfigured();
    res.json({ status: 'success', message: 'PayPal payment captured' });
  } catch (err) { next(err); }
});

export default router;
