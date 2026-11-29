import { useState } from 'react'

import {
  Calculator,
  Sparkles,
} from 'lucide-react'

import MarketplaceSelector from '../marketplace/MarketplaceSelector'
import ProductDetails from './ProductDetails'
import DeliveryDetails from './DeliveryDetails'
import MarketingCosts from './MarketingCosts'
import ProfitSummary from './results/ProfitSummary'
import FeeBreakdown from './results/FeeBreakdown'

import { ukFeeConfig } from '../../config/fees/uk/categories'
import { calculatorFeatures } from '../../config/data/calculatorFeatures'

import {
  getUKCommissionRate,
  calculatePercentageFee,
} from '../../calculations/calculateFees'
import { calculateProfit } from '../../calculations/calculateProfit'

function CalculatorLayout() {
  const [sellingPrice, setSellingPrice] = useState('')
  const [customerShipping, setCustomerShipping] = useState('')
  type FulfilmentMethod = 'platform' | 'seller' | 'fbt'

  const [fulfilmentMethod, setFulfilmentMethod] =
    useState<FulfilmentMethod>('platform')
  const [deliveryCost, setDeliveryCost] = useState('')

  const [productCost, setProductCost] = useState('')
  const [sellerDiscount, setSellerDiscount] = useState('')
  const [platformDiscount, setPlatformDiscount] = useState('')
  const [affiliateRate, setAffiliateRate] = useState('')

  const [marketplace, setMarketplace] = useState('UK')
  const [country, setCountry] = useState('Germany')
  const [vatRegistration, setVatRegistration] = useState('not-registered')

  const [categoryId, setCategoryId] = useState(
    ukFeeConfig.categories[0].id
  )
  const [subcategoryId, setSubcategoryId] = useState('')

  const commissionRate =
    marketplace === 'UK'
      ? getUKCommissionRate(categoryId, subcategoryId)
      : null

  const commissionFee =
    commissionRate !== null
      ? calculatePercentageFee(
          Math.max(
            0,
            Number(sellingPrice) -
              Number(sellerDiscount) +
              Number(customerShipping) 
          ),
          commissionRate
        )
      : null

      const vat =
        marketplace === 'UK' && vatRegistration === 'registered'
          ? calculatePercentageFee(
              Number(sellingPrice) -
              Number(sellerDiscount) +
              Number(customerShipping),
              20 / 1.2
            )
          : 0

  const shippedBySellerFee =
    fulfilmentMethod === 'seller' ? 0.50 : 0

  const profitResult =
    commissionFee !== null
      ? calculateProfit(
          {
            commissionRate: String(commissionRate ?? 0),
            vatRate: marketplace === 'UK' && vatRegistration === 'registered'
              ? String(20 / 1.2)
              : '0',
            marketplace,
            country,
            sellingPrice,
            customerShipping,
            fulfilmentMethod,
            deliveryCost,
            productCost,
            sellerDiscount,
            platformDiscount,
            affiliateRate,
          },
          {
            vat,
            commissionFee,
            shippedBySellerFee,
          }
        )
      : null

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,2.05fr)_minmax(320px,1fr)]">

      {/* Calculator Inputs */}
      <div className="min-w-0 overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-xl shadow-blue-200/50">

        <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 p-6 text-white">
          <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-20 right-40 h-40 w-40 rounded-full bg-sky-300/20" />

          <div className="relative flex items-center gap-4">
            <div className="rounded-xl bg-white/20 p-3 shadow-inner">
              <Calculator size={32} />
            </div>

            <div>
              <h2 className="text-2xl font-bold">
                Calculator Inputs
              </h2>
              <p className="mt-1 text-sm text-blue-50">
                Enter your marketplace, product and fulfilment details.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-6">

          <MarketplaceSelector
            marketplace={marketplace}
            setMarketplace={setMarketplace}
            country={country}
            setCountry={setCountry}
            vatRegistration={vatRegistration}
            setVatRegistration={setVatRegistration}
          />

          <div className="border-t border-blue-100 pt-6">
            <ProductDetails
              marketplace={marketplace}
              sellingPrice={sellingPrice}
              setSellingPrice={setSellingPrice}
              customerShipping={customerShipping}
              setCustomerShipping={setCustomerShipping}
              categoryId={categoryId}
              setCategoryId={setCategoryId}
              subcategoryId={subcategoryId}
              setSubcategoryId={setSubcategoryId}
            />
          </div>

          <div className="border-t border-blue-100 pt-6">
            <DeliveryDetails
              fulfilmentMethod={fulfilmentMethod}
              setFulfilmentMethod={setFulfilmentMethod}
              deliveryCost={deliveryCost}
              setDeliveryCost={setDeliveryCost}
            />
          </div>

          <div className="border-t border-blue-100 pt-6">
            <MarketingCosts
              productCost={productCost}
              setProductCost={setProductCost}
              sellerDiscount={sellerDiscount}
              setSellerDiscount={setSellerDiscount}
              platformDiscount={platformDiscount}
              setPlatformDiscount={setPlatformDiscount}
              affiliateRate={affiliateRate}
              setAffiliateRate={setAffiliateRate}
            />
          </div>

        </div>
      </div>

      {/* Right Sidebar */}
      <div className="space-y-6 lg:sticky lg:top-6">

        {/* Profit Summary */}
        <ProfitSummary 
          marketplace={marketplace}
          profit={profitResult?.netProfit ?? null}
          margin={profitResult?.profitMargin ?? null}
        />

        <FeeBreakdown
          marketplace={marketplace}
          commissionFee={commissionFee}
          shippedBySellerFee={shippedBySellerFee}
          vat={vat}
          sellingPrice={Number(sellingPrice) || 0}
          customerShipping={Number(customerShipping) || 0}
          deliveryCost={profitResult?.deliveryCost ?? 0}
          productCost={profitResult?.productCost ?? 0}
          sellerDiscount={profitResult?.sellerDiscount ?? 0}
          platformDiscount={Number(platformDiscount) || 0}
          affiliateCommission={profitResult?.affiliateCommission ?? 0}
          totalSellingCosts={profitResult?.totalSellingCosts ?? 0}
          netProfit={profitResult?.netProfit ?? 0}
          breakEvenPrice={profitResult?.breakEvenPrice ?? 0}
        />

      </div>

      {/* Why Use This Calculator - Full Width */}
      <div className="lg:col-span-2 rounded-2xl border border-purple-200 bg-gradient-to-br from-white via-purple-50 to-blue-50 p-5 shadow-lg shadow-purple-100/50">

        <div className="mb-5 flex items-center gap-3">
          <Sparkles size={27} className="text-purple-600" />
          <h2 className="text-lg font-bold text-blue-950">
            Why Use This Calculator?
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {calculatorFeatures.map((feature) => {
            const Icon = feature.icon

            return (
              <div
                key={feature.label}
                className="flex items-start gap-3 rounded-xl border border-blue-100 bg-white/80 p-4"
              >
                <div className={`rounded-lg p-2 ${feature.color}`}>
                  <Icon size={21} />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-sm font-bold text-slate-800">
                    {feature.label}
                  </span>

                  <p className="text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default CalculatorLayout
