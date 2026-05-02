'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';

const CurrencyContext = createContext();

// AED -> USD rate (taxminiy: 1 USD = 3.67 AED)
const RATES = {
  AED: 1,
  USD: 0.272
};

const SYMBOLS = {
  AED: 'AED',
  USD: '$'
};

export function CurrencyProvider({ children }) {
  const [currency, setCurrencyState] = useState('AED');

  useEffect(() => {
    const saved = Cookies.get('currency');
    if (saved && RATES[saved]) setCurrencyState(saved);
  }, []);

  const setCurrency = (c) => {
    setCurrencyState(c);
    Cookies.set('currency', c, { expires: 365 });
  };

  // Narxni AED'dan tanlangan valyutaga aylantirish
  const convert = (priceInAED) => {
    if (!priceInAED) return 0;
    return Math.round(priceInAED * RATES[currency]);
  };

  // Narxni format qilish (masalan "AED 352" yoki "$96")
  const format = (priceInAED) => {
    const value = convert(priceInAED);
    if (currency === 'USD') return `$${value.toLocaleString()}`;
    return `${SYMBOLS[currency]} ${value.toLocaleString()}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, convert, format, symbol: SYMBOLS[currency] }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export const useCurrency = () => useContext(CurrencyContext);
