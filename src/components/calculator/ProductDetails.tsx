
import { ukFeeConfig } from '../../config/fees/uk/categories'
import { LayoutGrid, Package, Tag, Info } from 'lucide-react'
import currency from '../../assets/currency.png'
import customerPaidShipping from '../../assets/customer-paid-shipping.png'
import SectionHeading from '../layout/SectionHeading'
import Input from '../layout/Input'


type ProductDetailsProps = {
  marketplace: string
  sellingPrice: string
  setSellingPrice: (value: string) => void
  customerShipping: string
  setCustomerShipping: (value: string) => void
  categoryId: string
  setCategoryId: (value: string) => void
  subcategoryId: string
  setSubcategoryId: (value: string) => void
}

function ProductDetails({
  marketplace,
  sellingPrice,
  setSellingPrice,
  customerShipping,
  setCustomerShipping,
  categoryId,
  setCategoryId,
  subcategoryId,
  setSubcategoryId,
}: ProductDetailsProps) {
  
  const selectedCategory = ukFeeConfig.categories.find(
    (category) => category.id === categoryId
  )

  const selectedSubcategory = selectedCategory?.subcategories?.find(
    (subcategory) => subcategory.id === subcategoryId
  )

  const commissionRate =
    selectedSubcategory?.commissionRate ??
    selectedCategory?.commissionRate

  function handleCategoryChange(id: string) {
    setCategoryId(id)

    const category = ukFeeConfig.categories.find(
      (item) => item.id === id
    )

    setSubcategoryId(category?.subcategories?.[0]?.id ?? '')
  }

  return (
    <div className="space-y-5">

      {/* Section Heading */}
      <SectionHeading 
        icon={Package}
        title='Product Information'
        description='Enter product details and selling price.'
      />
      
      {/* Category and Commission */}
      {marketplace === 'UK' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1.7fr)_minmax(180px,0.8fr)]">

          <div className="space-y-3">

            {/* Main Category */}
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
                <LayoutGrid size={18} className="text-blue-600" />
                Product Category
              </label>

              <select
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                value={categoryId}
                onChange={(event) => handleCategoryChange(event.target.value)}
              >
                {ukFeeConfig.categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Subcategory */}
            {selectedCategory?.subcategories && (
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-800">
                  <Tag size={18} className="text-blue-600" />
                  Product Subcategory
                </label>

                <select
                  className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  value={subcategoryId}
                  onChange={(event) => setSubcategoryId(event.target.value)}
                >
                  {selectedCategory.subcategories.map((subcategory) => (
                    <option key={subcategory.id} value={subcategory.id}>
                      {subcategory.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Commission Rate */}
          <div className="flex items-center">
            <div className="flex min-h-[104px] items-center gap-3 rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-100 p-4 shadow-sm">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 text-white shadow-md">
                <Tag size={25} />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-semibold text-slate-700">
                    TikTok Commission Rate
                  </p>

                  <span
                    title="Commission rate depends on the selected marketplace and product category."
                    className="cursor-help text-blue-500"
                  >
                    <Info />
                  </span>
                </div>

                <p className="mt-1 text-3xl font-extrabold leading-none text-blue-950">
                  {commissionRate ?? 'N/A'}
                  {commissionRate != null ? '%' : ''}
                </p>
              </div>

            </div>
          </div>
          </div>
        ) : (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <Info size={22} className="mt-0.5 shrink-0 text-amber-600" />
              <div>
                <p className="font-semibold text-amber-900">
                  Coming Soon for this marketplace
                </p>
                <p className="mt-1 text-sm text-amber-800">
                  Verified TikTok Shop fee data for this marketplace is
                  currently not available. We are working on it and will be back soon.
                </p>
              </div>
            </div>
          </div>
        )}
      
      {/* Selling Price and Customer Shipping */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input 
          title='Selling Price'
          value={sellingPrice}
          onChange={setSellingPrice}
          placeholder='Enter selling price'
          icon={currency}
        />
    
        <Input 
          title='Customer-Paid Shipping'
          value={customerShipping}
          onChange={setCustomerShipping}
          placeholder='Enter shipping charged to customer'
          icon={customerPaidShipping}
        />            
      </div>
    </div>
  )
}

export default ProductDetails
