import { IsEmail, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreatePaymentIntentDto {
  @IsInt()
  @Min(50)
  amount: number;

  @IsString()
  currency: string;

  @IsOptional()
  @IsEmail()
  customerEmail?: string;
}
