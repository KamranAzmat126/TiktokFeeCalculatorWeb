
import { useEffect } from 'react'
import { Store } from 'lucide-react'
import SellerDetails from './SellerDetails'
import marketplaceGlobe from '../../assets/marketplace-globe.png'
import { marketplaceOptions} from '../../config/counties/countries'
import FlagDropdown from './FlagDropDown'
import EUCountries from './EUCountries'
import SectionHeading from '../layout/SectionHeading'


type MarketplaceSelectorProps = {
  marketplace: string
  setMarketplace: (value: string) => void
  country: string
  setCountry: (value: string) => void
  vatRegistration: string
  setVatRegistration: (value: string) => void
}


function MarketplaceSelector({
  marketplace,
  setMarketplace,
  country,
  setCountry,
  vatRegistration,
  setVatRegistration}: MarketplaceSelectorProps) {  
    useEffect(() => {
      console.log('Selected EU Country:', country)
    }, [country])

  return (
    
    <div className="space-y-5">

      {/* Section Heading */}
      
      <SectionHeading 
        icon={Store}
        title='Marketplace & Seller Details'
        description='Selection your marketplace and seller information'
      />

      {/* Three-column layout */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:items-end">

        {/* Marketplace */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <img
              src={marketplaceGlobe}
              alt="Marketplace"
              className="h-6 w-6 rounded-md object-contain"
            />
            Marketplace
          </label>

          <FlagDropdown 
            options={marketplaceOptions}
            value={marketplace}
            onChange={setMarketplace}
          />
        </div>

        <SellerDetails 
          vatRegistration={vatRegistration}
          setVatRegistration={setVatRegistration}
        />

        {/* EU Country Selection */}
        
        {marketplace === 'EU' && (
          <EUCountries 
            value={country}
            onChange={setCountry}
          />
        )}
      </div>
    </div>
  )
}


export default MarketplaceSelector
