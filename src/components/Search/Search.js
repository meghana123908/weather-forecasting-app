import React, { useState } from 'react';
import { AsyncPaginate } from 'react-select-async-paginate';
import { fetchCities } from '../../api/OpenWeatherService';

const Search = ({ onSearchChange }) => {
  const [searchValue, setSearchValue] = useState(null);

  const loadOptions = async (inputValue) => {
    try {
      const citiesList = await fetchCities(inputValue);

      if (!citiesList || !citiesList.data) {
        return { options: [] };
      }

      return {
        options: citiesList.data.map((city) => {
          return {
            value: `${city.latitude} ${city.longitude}`,
            label: `${city.name}, ${city.region || city.countryCode}`,
          };
        }),
      };
    } catch (error) {
      console.error('Error loading cities:', error);
      return { options: [] };
    }
  };

  const onChangeHandler = (enteredData) => {
    setSearchValue(enteredData);
    onSearchChange(enteredData);
  };

  const customStyles = {
    control: (provided) => ({
      ...provided,
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      borderColor: 'rgba(255, 255, 255, 0.3)',
      color: 'white',
      '&:hover': {
        borderColor: 'rgba(255, 255, 255, 0.5)',
      },
    }),
    input: (provided) => ({
      ...provided,
      color: 'white',
    }),
    singleValue: (provided) => ({
      ...provided,
      color: 'white',
    }),
    placeholder: (provided) => ({
      ...provided,
      color: 'rgba(255, 255, 255, 0.7)',
    }),
    menu: (provided) => ({
      ...provided,
      backgroundColor: 'rgba(30, 30, 30, 0.95)',
      backdropFilter: 'blur(10px)',
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isFocused ? 'rgba(45, 149, 189, 0.8)' : 'transparent',
      color: 'white',
      '&:hover': {
        backgroundColor: 'rgba(45, 149, 189, 0.6)',
      },
    }),
  };

  return (
    <AsyncPaginate
      placeholder="🔍 Search for Indian cities (e.g., Mumbai, Delhi, Bangalore)"
      debounceTimeout={600}
      value={searchValue}
      onChange={onChangeHandler}
      loadOptions={loadOptions}
      styles={customStyles}
      noOptionsMessage={() => 'No Indian cities found'}
      loadingMessage={() => 'Searching Indian cities...'}
    />
  );
};

export default Search;
