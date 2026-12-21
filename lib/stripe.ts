import "server-only";
import Stripe from 'stripe';
import { env } from './env';

export const stripe = new Stripe(env.SSK, {
    apiVersion: "2026-04-22.dahlia",
    typescript: true,
});