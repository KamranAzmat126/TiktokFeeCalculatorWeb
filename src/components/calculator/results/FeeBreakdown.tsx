
import { ReceiptText } from 'lucide-react'

type FeeBreakdownProps = {
  marketplace: string
  commissionFee: number | null
  shippedBySellerFee: number
  vat: number
  sellingPrice: number
  customerShipping: number
  deliveryCost: number
  productCost: number
  sellerDiscount: number
  platformDiscount: number
  affiliateCommission: number
  totalSellingCosts: number
  netProfit: number
  breakEvenPrice: number
}

function FeeBreakdown({
  marketplace,
  commissionFee,
  shippedBySellerFee,
  vat,
  sellingPrice,
  customerShipping,
  deliveryCost,
  productCost,
  sellerDiscount,
  platformDiscount,
  affiliateCommission,
  totalSellingCosts,
  breakEvenPrice,
} : FeeBreakdownProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-lg shadow-blue-100/50">

      {/* Header */}
      <div className="flex items-center gap-4 border-b border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50 p-5">
        <div className="rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 p-4 text-white shadow-lg shadow-blue-300">
          <ReceiptText size={30} strokeWidth={3} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-blue-950">
            Fee Breakdown
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Detailed breakdown of your selling costs.
          </p>
        </div>
      </div>

      {/* Breakdown items will go here */}
      {marketplace === 'UK' ? (
        <div className="space-y-3 p-5">

        {[
            'Product Selling Price',
            'Customer-Paid Shipping',
            'VAT / Sales Tax',
            'TikTok Commission Fee',
            'Shipped by Seller Service Fee',
            'Delivery / Fulfilment Cost',
            'Product Purchase Cost',
            'Seller-Funded Discount',
            'Platform-Funded Discount',
            'Affiliate Commission',
        ].map((item) => (
            <div
            key={item}
            className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3"
            >
            <span className="text-sm font-medium text-slate-600">
                {item}
            </span>
            <span className="text-sm font-semibold text-slate-700">
                {`£${(
                    item === 'Product Selling Price' ? sellingPrice :
                    item === 'Customer-Paid Shipping' ? customerShipping :
                    item === 'VAT / Sales Tax' ? vat :
                    item === 'TikTok Commission Fee' ? commissionFee ?? 0 :
                    item === 'Shipped by Seller Service Fee' ? shippedBySellerFee :
                    item === 'Delivery / Fulfilment Cost' ? deliveryCost :
                    item === 'Product Purchase Cost' ? productCost :
                    item === 'Seller-Funded Discount' ? sellerDiscount :
                    item === 'Platform-Funded Discount'? platformDiscount:
                    item === 'Affiliate Commission' ? affiliateCommission :
                    0
                ).toFixed(2)}`}
                </span>
            </div>
        ))}

        <div className="flex items-center justify-between p-3 bg-gradient-to-br from-red-400 to-red-300 gap-4 rounded-2xl border-red-200">
            <span className="text-m font-bold text-red-950">
                Total Selling Costs
            </span>
            <span className="text-m font-bold text-red-950">
                £{totalSellingCosts.toFixed(2)}
            </span>
        </div>

        <div className="flex items-center justify-between p-3 bg-gradient-to-br from-blue-300 to-blue-300 rounded-2xl border-slate-200 pt-4">
            <span className="text-l font-bold text-blue-800">
                Break-Even Selling Price
            </span>
            <span className="text-l font-bold text-blue-800">
                £{breakEvenPrice.toFixed(2)}
            </span>
        </div>

        </div>
        ) : (
        <div className="p-5">
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            Fee breakdown is unavailable because verified fee data
            has not yet been added for this marketplace.
            </p>
        </div>
        )}



    </div>
  )
}

export default FeeBreakdown
