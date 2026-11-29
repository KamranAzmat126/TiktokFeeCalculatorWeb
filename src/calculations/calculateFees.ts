import Decimal from 'decimal.js'
import { ukFeeConfig } from '../config/fees/uk/categories'

export function getUKCommissionRate(
  categoryId: string,
  subcategoryId: string
): number | null {
  const category = ukFeeConfig.categories.find(
    (item) => item.id === categoryId
  )

  if (!category) return null

  if (category.subcategories) {
    const subcategory = category.subcategories.find(
      (item) => item.id === subcategoryId
    )

    if (!subcategory || subcategory.verificationStatus !== 'verified') {
      return null
    }

    return subcategory.commissionRate
  }

  return category.commissionRate ?? null
}

export function calculatePercentageFee(
  amount: number,
  rate: number
): number {
  return new Decimal(amount)
    .times(rate)
    .dividedBy(100)
    .toDecimalPlaces(2)
    .toNumber()
}