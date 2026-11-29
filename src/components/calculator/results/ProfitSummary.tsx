import { Calculator, ChartNoAxesColumnIncreasing } from "lucide-react";


type ProfitSummaryProps = {
  marketplace: string
  profit: number | null
  margin: number | null
}
function ProfitSummary({marketplace, profit, margin} : ProfitSummaryProps){
    return(
        <div className="overflow-hidden rounded-2xl border border-blue-200 bg-white shadow-lg shadow-blue-100/50">

          <div className="flex items-center gap-4 border-b border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50 p-5">
            <div className="rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 p-3 text-white shadow-md shadow-blue-200">
              <ChartNoAxesColumnIncreasing size={30} strokeWidth={5} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-blue-950">
                Profit Summary
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Your estimated calculation results.
              </p>
            </div>
          </div>

          <div className="p-5">
            <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-white to-blue-50 p-6 text-center">
              <div className="mb-4 flex justify-center">
                <div className="rounded-full bg-blue-50 p-5 text-blue-600">
                  <Calculator size={42} strokeWidth={2} />
                </div>
              </div>

              {marketplace === 'UK' && profit !== null && margin !== null ? (
                <div className="space-y-3">
                    <p className="text-sm font-medium text-slate-500">Estimated Net Profit</p>
                    <p className={`text-5xl font-extrabold tracking-tight ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    £{profit.toFixed(2)}
                    </p>
                    <p className="text-sm font-semibold text-blue-950">
                    Profit Margin: {margin.toFixed(2)}%
                    </p>
                </div>
                ) : (
                <p className="font-bold text-blue-950">
                    {marketplace === 'UK'
                    ? 'Enter your product details to calculate profit.'
                    : 'Profit calculation is unavailable because verified fee data is not yet available for this marketplace.'}
                </p>
                )}
            </div>
          </div>
        </div>

    )
}

export default ProfitSummary