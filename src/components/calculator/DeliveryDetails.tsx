import { Truck } from 'lucide-react'
import SectionHeading from "../layout/SectionHeading"
import Input from "../layout/Input"
import fulfilmentCost from '../../assets/fulfilment-cost.png'


type FulfilmentMethod = 'platform' | 'seller' | 'fbt'

type DeliveryDetailsProps = {
  fulfilmentMethod: FulfilmentMethod
  setFulfilmentMethod: (value: FulfilmentMethod) => void
  deliveryCost: string
  setDeliveryCost: (value: string) => void
}

function DeliveryDetails({
  fulfilmentMethod,
  setFulfilmentMethod,
  deliveryCost,
  setDeliveryCost,}: DeliveryDetailsProps) {

  return (
    <div className="space-y-5">
        
      <div className="space-y-1">
        {/* Section heading */}
        <SectionHeading
          icon={Truck}
          title="Fulfilment Method"
          description="Select your fulfilment method."
        />

        <select
            value={fulfilmentMethod}
            onChange={(event) => setFulfilmentMethod(event.target.value as FulfilmentMethod)}
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
        >
            <option value="platform">Shipped via Platform</option>
            <option value="seller">Shipped by Seller</option>
            <option value="fbt">Fulfilled by TikTok (FBT)</option>
        </select>
        
        {/* shipping cost */}
        <Input 
          title={() =>{
            if (fulfilmentMethod === 'platform') return 'Platform Shipping / Label Cost'
            if (fulfilmentMethod === 'seller') return 'Actual Shipping Cost'
            return 'TikTok Fulfilment Cost'
          }}
          value={deliveryCost}
          onChange={setDeliveryCost}
          placeholder="Enter cost"
          icon={fulfilmentCost}
        />
      </div>
    </div>
  )
}

export default DeliveryDetails