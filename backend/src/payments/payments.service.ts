import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePaymentIntentDto } from './dto/create-payment-intent.dto';

@Injectable()
export class PaymentsService {
  private stripe: Stripe;

  constructor(private prisma: PrismaService) {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2023-10-16',
    });
  }

  async createPaymentIntent(dto: CreatePaymentIntentDto) {
    const { amount, currency, customerEmail } = dto;

    const paymentIntent = await this.stripe.paymentIntents.create({
      amount,
      currency,
      ...(customerEmail && { receipt_email: customerEmail }),
    });

    await this.prisma.payment.create({
      data: {
        stripePaymentId: paymentIntent.id,
        amount,
        currency,
        status: 'pending',
        customerEmail,
      },
    });

    return { clientSecret: paymentIntent.client_secret };
  }
}
