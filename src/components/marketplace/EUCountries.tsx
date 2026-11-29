import euEmblem from '../../assets/eu-emblem.png'
import FlagDropdown from './FlagDropDown'
import { euCountries } from '../../config/counties/eucountries'

type CountriesProps = {
    value: string,
    onChange: (country: string) => void
}

function EUCountries({value, onChange}: CountriesProps){
    return(
        <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <img
            src={euEmblem}
            alt="European Union"
            className="h-6 w-6 rounded-md object-contain"
            />
            EU Country
        </label>

        <FlagDropdown
            options={euCountries}
            value={value}
            onChange={onChange}
        />
        </div>
    )

}

export default EUCountries