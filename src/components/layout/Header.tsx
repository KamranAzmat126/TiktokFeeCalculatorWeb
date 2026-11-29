
import logo from '../../assets/logo.png'

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-blue-100 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-[1450px] items-center px-6 py-3">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="TikTok Fee Calculator logo"
            className="h-11 w-11 object-contain"
          />

          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-blue-950">
              TikTok Fee Calculator
            </span>

            <span className="text-xs font-medium tracking-wide text-slate-500">
              Seller Tools & Profit Insights
            </span>
          </div>
        </div>

      </div>
    </header>
  )
}

export default Header
