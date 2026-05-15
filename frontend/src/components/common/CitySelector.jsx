import { indianCities } from '../../utils/indiaLocations';
import { MapPin } from 'lucide-react';

const CitySelector = ({ selectedCity, onCityChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.entries(indianCities).map(([key, city]) => (
        <button
          key={key}
          onClick={() => onCityChange(city)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
            selectedCity?.name === city.name
              ? 'bg-[#002245] text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>{city.name}</span>
        </button>
      ))}
    </div>
  );
};

export default CitySelector;