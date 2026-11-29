export type CalculationInput = {
  marketplace: string
  country: string
  sellingPrice: string
  customerShipping: string
  fulfilmentMethod: 'platform' | 'seller' | 'fbt'
  deliveryCost: string
  productCost: string
  sellerDiscount: string
  platformDiscount: string
  affiliateRate: string
  commissionRate: string
  vatRate: string
}

export type CalculationResult = {
  totalRevenue: number
  vat: number
  commissionFee: number
  shippedBySellerFee: number
  deliveryCost: number
  productCost: number
  sellerDiscount: number
  affiliateCommission: number
  totalSellingCosts: number
  netProfit: number
  profitMargin: number
  breakEvenPrice: number
}