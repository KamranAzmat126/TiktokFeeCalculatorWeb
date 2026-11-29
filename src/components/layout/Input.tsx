
type InputProps={
    title:string | (() => string)
    value:string
    placeholder: string
    onChange: (value: string) => void
    icon?: string
}

function Input({title, value, placeholder, onChange, icon} : InputProps){
    return(
        <div className="flex items-end gap-2">
            {icon && (
                <div className="w-12 shrink-0">
                    <img
                    src={icon}
                    alt=""
                    className="h-12 w-12 shrink-0 object-contain"
                    />
                </div>
            )}
            <div className="min-w-0 flex-1">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                    {typeof title === 'function'? title() : title }
                </label>

                <input
                    type="number"
                    min="0"
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder={placeholder}
                    className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-800 shadow-sm transition placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
            </div>
        </div>
    )
}

export default Input