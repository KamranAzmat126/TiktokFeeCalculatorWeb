import { useState } from "react"
import type { Option } from "../../config/counties/options"
import { ChevronDown, Check } from "lucide-react"
import euEmblem from '../../assets/eu-emblem.png'


type FlagDropdownProps = {
  options: Option[]
  value: string
  onChange: (value: string) => void
}

function FlagDropdown({ options, value, onChange }: FlagDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)

  const selected = options.find((option) => option.value === value)

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-xl border border-blue-200 bg-white px-4 py-3 text-left transition hover:border-blue-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
      >
        <span className="flex items-center gap-3 text-slate-800">
          {selected?.flag ? (
            <span className="inline-flex overflow-hidden rounded-md border border-slate-200 shadow-sm">
              <span
                className={`fi fi-${selected.flag} block h-4 w-6`}
                aria-hidden="true"
              />
            </span>
          ) : (
            <img
              src={euEmblem}
              alt="European Union"
              className="h-6 w-6 object-contain"
            />
          )}

          <span>{selected?.label}</span>
        </span>

        <ChevronDown
          size={18}
          className={`text-slate-500 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 max-h-64 w-full overflow-y-auto rounded-xl border border-blue-100 bg-white p-1 shadow-xl shadow-blue-100/60">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                onChange(option.value)
                setIsOpen(false)
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition hover:bg-blue-50 ${
                value === option.value
                  ? 'bg-blue-50 font-semibold text-blue-700'
                  : 'text-slate-700'
              }`}
            >
              <span className="flex items-center gap-3">
                {option.flag ? (
                  <span className="inline-flex overflow-hidden rounded-md border border-slate-200 shadow-sm">
                    <span
                      className={`fi fi-${option.flag} block h-4 w-6`}
                      aria-hidden="true"
                    />
                  </span>
                ) : (
                  <img
                    src={euEmblem}
                    alt="European Union"
                    className="h-6 w-6 object-contain"
                  />
                )}

                {option.label}
              </span>

              {value === option.value && (
                <Check size={17} className="text-blue-600" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default FlagDropdown;