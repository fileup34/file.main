import { useState, useEffect } from 'react';
import { Card, RangeSlider, Button, Checkbox, Tooltip } from 'flowbite-react';
import { IconCircleCheck } from '@tabler/icons-react';
import TablerIcon from './TablerIcon';
import { Link } from "react-router-dom"

// Exchange rate and currency symbols
const EUR_TO_USD = 1.09;
const currencySymbols = {
  USD: "$",
  EUR: "€",
  AUD: "$",
  CAD: "$",
  JPY: "¥",
  SEK: "kr",
  PLN: "zł",
  BGN: "лв",
  DKK: "kr",
  CZK: "Kč",
  HUF: "Ft",
  NZD: "$",
  NOK: "kr",
  GBP: "£",
  AED: "د.إ",
  JOD: "د.أ",
  KWD: "د.ك",
  BHD: "د.ب",
  SAR: "﷼",
  QAR: "﷼",
  OMR: "﷼"
};

// Currency flags mapping
const currencyFlags = {
  USD: "🇺🇸",
  EUR: "🇪🇺",
  AUD: "🇦🇺",
  CAD: "🇨🇦",
  JPY: "🇯🇵",
  SEK: "🇸🇪",
  PLN: "🇵🇱",
  BGN: "🇧🇬",
  DKK: "🇩🇰",
  CZK: "🇨🇿",
  HUF: "🇭🇺",
  NZD: "🇳🇿",
  NOK: "🇳🇴",
  GBP: "🇬🇧",
  AED: "🇦🇪",
  JOD: "🇯🇴",
  KWD: "🇰🇼",
  BHD: "🇧🇭",
  SAR: "🇸🇦",
  QAR: "🇶🇦",
  OMR: "🇴🇲"
};

// Base prices in EUR
const basePrices = {
  perPDFBase: 10.99 / 5,
  perQuestionBase: 10.99 / 103,
  sizePrice: {
    upTo9MB: 10.99 / 9.7,
    upTo30MB: (29.99 - 10.99) / (30 - 9.7),
    upTo50MB: (49.99 - 29.99) / (50 - 30),
  }
};

// Helper functions
const getCurrencySymbol = (currency: string) => {
  return currencySymbols[currency as keyof typeof currencySymbols] || currency;
};

const getCurrencyFlag = (currency: string) => {
  return currencyFlags[currency as keyof typeof currencyFlags] || "";
};

const CustomPricingCard = ({ onPriceChange, currency = 'USD' }:any) => {
  const [numberOfPDFs, setNumberOfPDFs] = useState(5);
  const [numberOfQuestions, setNumberOfQuestions] = useState(50);
  const [pdfSize, setPdfSize] = useState(10);
  const [price, setPrice] = useState(0);
  const [apiAccess, setApiAccess] = useState(false);

  // Function to convert EUR to other currencies
  const convertPrice = (eurPrice: number) => {
    const conversionRates = {
      EUR: 1,
      USD: 1.09,
      AUD: 1.67,
      CAD: 1.47,
      JPY: 168.5,
      SEK: 12.07,
      PLN: 4.44,
      BGN: 1.96,
      DKK: 7.46,
      CZK: 26.35,
      HUF: 432.5,
      NZD: 1.85,
      NOK: 11.82,
      GBP: 0.86,
      AED: 4.00,
      JOD: 0.77,
      KWD: 0.34,
      BHD: 0.41,
      SAR: 4.08,
      QAR: 3.97,
      OMR: 0.42
    };
    
    return eurPrice * conversionRates[currency as keyof typeof conversionRates];
  };

  const calculatePrice = () => {
    // Get base prices for current currency
    const perPDFPrice = convertPrice(basePrices.perPDFBase);
    const perQuestionPrice = convertPrice(basePrices.perQuestionBase);
    const perMBPrice = {
      upTo9MB: convertPrice(basePrices.sizePrice.upTo9MB),
      upTo30MB: convertPrice(basePrices.sizePrice.upTo30MB),
      upTo50MB: convertPrice(basePrices.sizePrice.upTo50MB),
    };
  
    // Calculate PDF price
    let pdfPrice = numberOfPDFs * perPDFPrice;
    let questionPrice = numberOfQuestions * perQuestionPrice;
    let sizePrice = 0;
  
    // Calculate size price based on the tier
    if (pdfSize <= 9.7) {
      sizePrice = pdfSize * perMBPrice.upTo9MB;
    } else if (pdfSize <= 30) {
      sizePrice = (9.7 * perMBPrice.upTo9MB) + ((pdfSize - 9.7) * perMBPrice.upTo30MB);
    } else if (pdfSize <= 50) {
      sizePrice = (9.7 * perMBPrice.upTo9MB) + (20.3 * perMBPrice.upTo30MB) + ((pdfSize - 30) * perMBPrice.upTo50MB);
    } else {
      sizePrice = (9.7 * perMBPrice.upTo9MB) + (20.3 * perMBPrice.upTo30MB) + (20 * perMBPrice.upTo50MB) + ((pdfSize - 50) * perMBPrice.upTo50MB);
    }
  
    // Total price before any discounts or adjustments
    let totalPrice = pdfPrice + questionPrice + sizePrice;
  
    if (apiAccess) {
      totalPrice += totalPrice * 0.1;
    }
  
    return totalPrice;
  };

  // Listen for currency changes
  useEffect(() => {
    const handleCurrencyChange = (e: CustomEvent) => {
      const newPrice = calculatePrice();
      setPrice(newPrice);
      onPriceChange(newPrice);
    };

    window.addEventListener('currencyChange', handleCurrencyChange as EventListener);
    return () => {
      window.removeEventListener('currencyChange', handleCurrencyChange as EventListener);
    };
  }, []);

  useEffect(() => {
    const newPrice = calculatePrice();
    setPrice(newPrice);
    onPriceChange(newPrice);
  }, [numberOfPDFs, numberOfQuestions, pdfSize, onPriceChange, apiAccess, currency]);

  return (
    <div className="w-full" style={{maxWidth: 310}} key="custom-card">
      <div className="rounded-medium bg-white p-2.5 shadow-box dark:bg-dark-200">
        <div className="rounded border border-dashed border-gray-100 p-6 dark:border-borderColor-dark">
          <h3 className="mb-2">Custom Plan</h3>

          <div className="price-month mb-10">
            {price > 0 ? (
              <h2 style={{ fontSize: '28px'}}>
                {getCurrencyFlag(currency)} {getCurrencySymbol(currency)}
                {price.toFixed(2)}
              </h2>
            ) : (
              <h2 style={{ fontSize: '28px'}}>
                from {getCurrencyFlag(currency)} {getCurrencySymbol(currency)}
                <span>{convertPrice(0.99).toFixed(2)}</span>
              </h2>
            )}
          </div>

          <div className="after:bg-[url(/images/banking/border.svg')] relative after:absolute after:-top-12 after:h-0.5 after:w-full after:bg-full after:bg-center after:bg-no-repeat dark:after:bg-[url('/images/banking/border-dark.svg')]">
            <div className="pricing-body">
              <div className="feature-item">
                <span style={{display: 'block'}}>{numberOfPDFs} PDFs</span>
                <RangeSlider
                  style={{ width: "100%" }}
                  min={1}
                  max={300}
                  step={1}
                  value={numberOfPDFs}
                  onChange={(e:any) => setNumberOfPDFs(e.target.value)}
                />
              </div>
              <div className="feature-item">
                <span style={{display: 'block', marginTop: 10}}>{numberOfQuestions} Questions</span>
                <RangeSlider
                  min={10}
                  max={3000}
                  step={10}
                  style={{ width: "100%" }}
                  value={numberOfQuestions}
                  onChange={(e: any) => setNumberOfQuestions(e.target.value)}
                />
              </div>
              <div className="feature-item">
                <span style={{display: 'block', marginTop: 10}}>{pdfSize} MB/pdf</span>
                <RangeSlider
                  min={1}
                  max={100}
                  style={{ width: "100%" }}
                  step={1}
                  value={pdfSize}
                  onChange={(e: any) => setPdfSize(e.target.value)}
                />
              </div>
              <div className="feature-item" style={{marginBottom: 20}}>
                <span style={{display: 'block', marginTop: 10}}>API Access</span>
                <Checkbox
                  id="apiAccess"
                  checked={apiAccess}
                  onChange={(e: any) => setApiAccess(e.target.checked)}
                  style={{ marginTop: 10 }}
                />
              </div>
            </div>
          </div>
          <Link 
            to={`../checkout/0?price=${price.toFixed(2)}&numberOfPDFs=${numberOfPDFs}&numberOfQuestions=${numberOfQuestions}&pdfSize=${pdfSize}&apiAccess=${apiAccess}&currency=${currency}`}
            className="btn btn-primary d-block" 
            style={{width: '100%', margin: '10px 0 20px 0'}}
          >
            Buy
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CustomPricingCard;