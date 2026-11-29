import Decimal from 'decimal.js'
import type { CalculationInput, CalculationResult } from './types'

export function calculateProfit(
  input: CalculationInput,
  fees: Pick<
    CalculationResult,
    'vat' | 'commissionFee' | 'shippedBySellerFee'
  >
): CalculationResult {
  const sellingPrice = new Decimal(input.sellingPrice || 0)
  const customerShipping = new Decimal(input.customerShipping || 0)
  const deliveryCost = new Decimal(input.deliveryCost || 0)
  const productCost = new Decimal(input.productCost || 0)
  const sellerDiscount = new Decimal(input.sellerDiscount || 0)
  const platformDiscount = new Decimal(input.platformDiscount || 0)

  const totalRevenue = sellingPrice
    .minus(sellerDiscount)
    .plus(customerShipping)

  const affiliateCommission = sellingPrice
    .minus(sellerDiscount)
    .minus(platformDiscount)
    .times(input.affiliateRate || 0)
    .dividedBy(100)

  const totalSellingCosts = new Decimal(fees.vat)
    .plus(fees.commissionFee)
    .plus(fees.shippedBySellerFee)
    .plus(deliveryCost)
    .plus(productCost)
    .plus(affiliateCommission)

  const netProfit = totalRevenue.minus(totalSellingCosts)

  const profitMargin = totalRevenue.isZero() || totalRevenue.isNegative()
    ? new Decimal(0)
    : netProfit.dividedBy(totalRevenue).times(100)
  
  const commissionRate = new Decimal(input.commissionRate || 0).dividedBy(100)
  const vatRate = new Decimal(input.vatRate || 0).dividedBy(100)
  const affiliateRate = new Decimal(input.affiliateRate || 0).dividedBy(100)

  const totalPercentageCosts = commissionRate
    .plus(vatRate)
    .plus(affiliateRate)
  
  const fixedCosts = productCost
    .plus(deliveryCost)
    .plus(fees.shippedBySellerFee)

  const commissionOnPlatformDiscount = commissionRate.times(
    new Decimal(input.platformDiscount || 0)
  )

  const breakEvenRevenue = totalPercentageCosts.greaterThanOrEqualTo(1)
    ? new Decimal(0)
    : fixedCosts
        .plus(commissionOnPlatformDiscount)
        .dividedBy(new Decimal(1).minus(totalPercentageCosts))

  const breakEvenPrice = breakEvenRevenue
    .plus(sellerDiscount)
    .minus(customerShipping)


  return {
    totalRevenue: totalRevenue.toDecimalPlaces(2).toNumber(),
    vat: fees.vat,
    commissionFee: fees.commissionFee,
    shippedBySellerFee: fees.shippedBySellerFee,
    deliveryCost: deliveryCost.toNumber(),
    productCost: productCost.toNumber(),
    sellerDiscount: sellerDiscount.toNumber(),
    affiliateCommission: affiliateCommission.toDecimalPlaces(2).toNumber(),
    totalSellingCosts: totalSellingCosts.toDecimalPlaces(2).toNumber(),
    netProfit: netProfit.toDecimalPlaces(2).toNumber(),
    profitMargin: profitMargin.toDecimalPlaces(2).toNumber(),
    breakEvenPrice: Decimal.max(0, breakEvenPrice)
      .toDecimalPlaces(2)
      .toNumber(),
  }
}