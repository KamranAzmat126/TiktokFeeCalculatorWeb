import { Megaphone } from 'lucide-react'
import SectionHeading from '../layout/SectionHeading'
import Input from '../layout/Input'
import productCostIcon from '../../assets/product-cost.png'
import sellerDiscountIcon from '../../assets/seller-discount.png'
import affiliateRateIcon from '../../assets/affiliate-rate.png'
import adRate from '../../assets/ad-rate.png'

type MarketingCostsProps = {
  productCost: string
  setProductCost: (value: string) => void
  sellerDiscount: string
  setSellerDiscount: (value: string) => void
  affiliateRate: string
  setAffiliateRate: (value: string) => void
  platformDiscount: string
  setPlatformDiscount: (value: string) => void
}

function MarketingCosts({
        productCost,
        setProductCost,
        sellerDiscount,
        setSellerDiscount,
        affiliateRate,
        setAffiliateRate,
        platformDiscount,
        setPlatformDiscount
    }: MarketingCostsProps) {

    return(
        <div>
            {/* Section heading */}
            <SectionHeading 
                icon={Megaphone}
                title='Marketing & Product Cost'
                description='Enter your product cost, discounts and marketing expenses.'
            />
            <div className='grid grid-cols-1 gap-2 md:grid-cols-2'>
                {/* product cost */}
                <Input 
                    title='Product Cost (COGS)'
                    value={productCost}
                    placeholder='Enter product purchase cost'
                    onChange={setProductCost}
                    icon={productCostIcon}
                />
                <Input 
                    title='Seller Discount'
                    value={sellerDiscount}
                    placeholder='Enter seller discount'
                    onChange={setSellerDiscount}
                    icon={sellerDiscountIcon}
                />
                <Input 
                    title='Affiliate/Advertising Rate (%)'
                    value={affiliateRate}
                    placeholder='Enter affiliate rate'
                    onChange={setAffiliateRate}
                    icon={adRate}
                />
                <Input 
                    title='Platform-funded Discount'
                    value={platformDiscount}
                    placeholder='Enter platform funded discount'
                    onChange={setPlatformDiscount}
                    icon={affiliateRateIcon}
                />
            </div>
        </div>
    )
}

export default MarketingCosts