import React, { createContext, useState, useContext, useEffect } from 'react';

const TemperatureContext = createContext();

export const useTemperature = () => {
  const context = useContext(TemperatureContext);
  if (!context) {
    throw new Error('useTemperature must be used within TemperatureProvider');
  }
  return context;
};

export const TemperatureProvider = ({ children }) => {
  const [isCelsius, setIsCelsius] = useState(() => {
    const saved = localStorage.getItem('isCelsius');
    return saved ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('isCelsius', JSON.stringify(isCelsius));
  }, [isCelsius]);

  const toggleUnit = () => {
    setIsCelsius(prev => !prev);
  };

  const convertTemp = (temp) => {
    if (isCelsius) {
      return Math.round(temp);
    }
    return Math.round((temp * 9/5) + 32);
  };

  const getUnit = () => isCelsius ? '°C' : '°F';

  return (
    <TemperatureContext.Provider value={{ isCelsius, toggleUnit, convertTemp, getUnit }}>
      {children}
    </TemperatureContext.Provider>
  );
};
