
import { Wallet, TrendingUp, Scale, Calculator } from 'lucide-react'

type ResultDetailsProps={
    marketplace: string
}

function ResultsDetails({marketplace}: ResultDetailsProps) {
  const results = [
    {
      label: 'Total Selling Costs',
      value: '—',
      icon: Wallet,
    },
    {
      label: 'Net Profit',
      value: '—',
      icon: TrendingUp,
    },
    {
      label: 'Profit Margin',
      value: '—',
      icon: Scale,
    },
    {
      label: 'Break-even Selling Price',
      value: '—',
      icon: Calculator,
    },
  ]

  return (
    <div className="rounded-2xl border border-blue-200 bg-white p-5 shadow-lg shadow-blue-100/50">
      <h2 className="mb-5 text-lg font-bold text-blue-950">
        Profit Details
      </h2>

        {marketplace === 'UK' ? (
            <div className="space-y-4">
                {results.map((item) => {
                const Icon = item.icon

                return (
                    <div key={item.label} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-3">
                        <Icon size={20} className="text-blue-600" />
                        <span className="text-sm font-medium text-slate-600">{item.label}</span>
                    </div>
                    <span className="text-sm font-bold text-blue-950">{item.value}</span>
                    </div>
                )
                })}
            </div>
            ) : (
            <p className="text-sm text-slate-500">
                Profit details are unavailable because verified fee data is not yet available for this marketplace.
            </p>
        )}
      
    </div>
  )
}

export default ResultsDetails
