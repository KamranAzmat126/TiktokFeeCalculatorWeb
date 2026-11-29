
import { UserRound, Layers } from 'lucide-react'

type SellerDetailsProps = {
  vatRegistration: string
  setVatRegistration: (value: string) => void
}

function SellerDetails({vatRegistration, setVatRegistration}: SellerDetailsProps) {
  return (
    <div className='contents'>
      {/* Seller Account Type */}
      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <UserRound size={18} className="text-blue-600" />
          Seller Account Type
        </label>

        <select className="w-full rounded-xl border border-blue-200 bg-white px-4 py-4 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100">
          <option>Individual / Sole Trader</option>
          <option>Privately-owned Business</option>
          <option>Publicly-listed Business</option>
          <option>State-owned Business</option>
          <option>Charity</option>
        </select>
      </div>

      {/* VAT / Tax Registration */}
      <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
          <Layers size={18} className="text-blue-600" />
          VAT/Tax Registration Status
        </label>

        <select 
          value={vatRegistration}
          onChange={(event) => setVatRegistration(event.target.value)}
          className="w-full rounded-xl border border-blue-200 bg-white px-4 py-4 text-slate-800 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100">
          <option value="registered">Registered</option>
          <option value="not-registered">Not Registered</option>
        </select>
      </div>
    </div>
  )
}

export default SellerDetails
