import React, { useState, useCallback, useEffect } from 'react';
import { PlanType } from "@/utils/types";
import SuperButton from "@components/SuperButton";
import TablerIcon from "@components/TablerIcon";
import { MotionDiv, MotionItem } from "@components/animations";
import { useCurrentSubscription } from "@hooks/account";
import { useUser } from "@hooks/auth";
import { usePlans, useSettings } from "@hooks/index";
import { useLoginRegister } from "@hooks/templates";
import { IconCircleCheck } from "@tabler/icons-react";
import { Link } from "react-router-dom";
import CustomPricingCard from "./CustomPricingCard";
import { PricingData } from "@/data/data";

// Exchange rate constant
const USD_TO_EUR = 0.918; // 2.99 USD = 2.75 EUR

// Currency symbols mapping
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

// Function to get currency symbol
const getCurrencySymbol = (currency: string) => {
  return currencySymbols[currency as keyof typeof currencySymbols] || currency;
};

// Function to get currency flag
const getCurrencyFlag = (currency: string) => {
  return currencyFlags[currency as keyof typeof currencyFlags] || "";
};



export const teamPricingData = [
  {
    id: 1,
    title: "Basic",
    basePrice: {
      EUR: 7.99,
      USD: 8.70,
      AUD: 13.33,
      CAD: 11.78,
      JPY: 1349,
      SEK: 96.41,
      PLN: 35.50,
      BGN: 15.65,
      DKK: 59.70,
      CZK: 210.80,
      HUF: 3459,
      NZD: 14.81,
      NOK: 94.47,
      GBP: 6.86,
      AED: 31.96,
      JOD: 6.17,
      KWD: 2.67,
      BHD: 3.28,
      SAR: 32.63,
      QAR: 31.68,
      OMR: 3.35
    },
    baseDocuments: 10,
    baseQuestions: 150,
    priceList: [
      { name: "10 Documents" },
      { name: "Max document size: 15MB/pdf" },
      { name: "150 document questions" },
    ],
  },
  {
    id: 2,
    title: "Intermediate",
    basePrice: {
      EUR: 19.99,
      USD: 21.77,
      AUD: 33.34,
      CAD: 29.47,
      JPY: 3373,
      SEK: 241.05,
      PLN: 88.76,
      BGN: 39.12,
      DKK: 149.25,
      CZK: 526.99,
      HUF: 8646,
      NZD: 37.03,
      NOK: 236.17,
      GBP: 17.15,
      AED: 79.90,
      JOD: 15.43,
      KWD: 6.69,
      BHD: 8.20,
      SAR: 81.59,
      QAR: 79.21,
      OMR: 8.37
    },
    baseDocuments: 20,
    baseQuestions: 250,
    priceList: [
      { name: "20 Documents" },
      { name: "Max document size: 20MB/pdf" },
      { name: "250 document questions" },
    ],
  },
  {
    id: 3,
    title: "Advanced",
    basePrice: {
      EUR: 34.99,
      USD: 38.11,
      AUD: 58.36,
      CAD: 51.58,
      JPY: 5903,
      SEK: 421.83,
      PLN: 155.33,
      BGN: 68.46,
      DKK: 261.18,
      CZK: 922.23,
      HUF: 15131,
      NZD: 64.80,
      NOK: 413.33,
      GBP: 30.01,
      AED: 139.82,
      JOD: 27.00,
      KWD: 11.70,
      BHD: 14.35,
      SAR: 142.91,
      QAR: 138.69,
      OMR: 14.65
    },
    baseDocuments: 40,
    baseQuestions: 400,
    priceList: [
      { name: "40 Documents" },
      { name: "Max document size: 35MB/pdf" },
      { name: "400 document questions" },
    ],
  },
  {
    id: 4,
    title: "Professional",
    basePrice: {
      EUR: 59.99,
      USD: 65.35,
      AUD: 100.12,
      CAD: 88.45,
      JPY: 10123,
      SEK: 723.74,
      PLN: 266.43,
      BGN: 117.41,
      DKK: 448.07,
      CZK: 1582.42,
      HUF: 25962,
      NZD: 111.19,
      NOK: 709.26,
      GBP: 51.45,
      AED: 239.94,
      JOD: 46.33,
      KWD: 20.09,
      BHD: 24.63,
      SAR: 245.20,
      QAR: 238.05,
      OMR: 25.14
    },
    baseDocuments: 70,
    baseQuestions: 700,
    priceList: [
      { name: "70 Documents" },
      { name: "Max document size: 50MB/pdf" },
      { name: "700 document questions" },
    ],
  },
];

const userMultipliers = {
  1: 1, 2: 1.7, 3: 2.4, 4: 3, 5: 3.5, 6: 3.9, 7: 4.19, 8: 4.4
};

export default function PricingCards({ custom }: { custom: boolean }) {
  const { settings } = useSettings();
  const { isAuthenticated } = useUser();
  const { monthlyPlans, yearlyPlans } = usePlans();
  const { subscription } = useCurrentSubscription({ suspense: false });
  const { isOpen, open, close, LoginRegisterModel } = useLoginRegister();

  const [isCustom, setIsCustom] = useState(false);
  const [teamUserCounts, setTeamUserCounts] = useState({
    Basic: 1,
    Intermediate: 1,
    Advanced: 1,
    Professional: 1
  });

  // Get currency from localStorage
  const [currency, setCurrency] = useState(() => localStorage.getItem('currency') || 'USD');

  // Listen for currency changes
  useEffect(() => {
    const handleCurrencyChange = (e: CustomEvent) => {
      setCurrency(e.detail);
    };

    // Add event listener for our custom event
    window.addEventListener('currencyChange', handleCurrencyChange as EventListener);

    return () => {
      window.removeEventListener('currencyChange', handleCurrencyChange as EventListener);
    };
  }, []);

  const handlePlanActivation = useCallback((plan_id: number) => {
    console.log("clicked", plan_id);
  }, []);

  const calculateTeamPrice = (basePrice: any, planTitle: string) => {
    const userCount = teamUserCounts[planTitle as keyof typeof teamUserCounts];
    const price = basePrice[currency];
    return (price * userMultipliers[userCount as keyof typeof userMultipliers]).toFixed(2);
  };

  const calculateTeamDocuments = (baseDocuments: number, planTitle: string) => {
    const userCount = teamUserCounts[planTitle as keyof typeof teamUserCounts];
    return Math.floor(baseDocuments * userCount);
  };

  const calculateTeamQuestions = (baseQuestions: number, planTitle: string) => {
    const userCount = teamUserCounts[planTitle as keyof typeof teamUserCounts];
    return Math.floor(baseQuestions * userCount);
  };

  const renderPricingCard = (price: any, isTeamPricing: boolean = false) => (
    <div className="w-full" key={price.id}>
      <div className="rounded-medium bg-white p-2.5 shadow-box dark:bg-dark-200">
        <div className="rounded border border-dashed border-gray-100 p-6 dark:border-borderColor-dark">
          <h3 className="mb-2">{price.title}</h3>

          <div className="price-month mb-10">
            <h2 style={{ fontSize: '28px'}}>
              {getCurrencyFlag(currency)} {getCurrencySymbol(currency)}
              <span>
                {isTeamPricing
                  ? calculateTeamPrice(price.basePrice, price.title)
                  : price.priceMonthly[currency]}
              </span>
            </h2>
          </div>

          {isTeamPricing && (
            <div className="mb-4">
              <label className="block font-medium text-gray-700">
                Number of Users:
                <select
                  value={teamUserCounts[price.title as keyof typeof teamUserCounts]}
                  onChange={(e) => setTeamUserCounts(prev => ({...prev, [price.title]: Number(e.target.value)}))}
                  className="mt-1 p-2 block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </label>
            </div>
          )}

          <ul className="after:bg-[url(/images/banking/border.svg')] relative after:absolute after:-top-12 after:h-0.5 after:w-full after:bg-full after:bg-center after:bg-no-repeat dark:after:bg-[url('/images/banking/border-dark.svg')]">
            {isTeamPricing ? (
              <>
                <li className="mb-6 flex items-center gap-3.5" style={{textAlign: "left"}}>
                  <TablerIcon icon={IconCircleCheck} className="text-success" />
                  <span>{calculateTeamDocuments(price.baseDocuments, price.title)} Documents</span>
                </li>
                <li className="mb-6 flex items-center gap-3.5" style={{textAlign: "left"}}>
                  <TablerIcon icon={IconCircleCheck} className="text-success" />
                  <span>Max document size: {price.priceList[1].name.split(': ')[1]}</span>
                </li>
                <li className="mb-6 flex items-center gap-3.5" style={{textAlign: "left"}}>
                  <TablerIcon icon={IconCircleCheck} className="text-success" />
                  <span>{calculateTeamQuestions(price.baseQuestions, price.title)} document questions</span>
                </li>
              </>
            ) : (
              price.priceList.map((items: any, index: number) => (
                <li className="mb-6 flex items-center gap-3.5" key={index} style={{textAlign: "left"}}>
                  <TablerIcon icon={IconCircleCheck} className="text-success" />
                  <span>{items.name}</span>
                </li>
              ))
            )}
          </ul>
          
          {isAuthenticated ? (
            subscription ? (
              subscription?.plan_id == price.id ? (
                <SuperButton
                  onClick={() => handlePlanActivation(price.id)}
                  className="btn btn-primary w-full"
                  disabled
                >
                  Current
                </SuperButton>
              ) : (
                <Link
                  to={isTeamPricing 
                    ? `../checkout/custom?teamPlan=${price.title}&numberOfUsers=${teamUserCounts[price.title as keyof typeof teamUserCounts]}&numberOfDocuments=${calculateTeamDocuments(price.baseDocuments, price.title)}&numberOfQuestions=${calculateTeamQuestions(price.baseQuestions, price.title)}&currency=${currency}`
                    : `../checkout/${price.id}?currency=${currency}`
                  }
                  className="btn btn-primary block w-full"
                >
                  Buy
                </Link>
              )
            ) : (
              <Link
                to={isTeamPricing 
                  ? `../checkout/custom?teamPlan=${price.title}&numberOfUsers=${teamUserCounts[price.title as keyof typeof teamUserCounts]}&numberOfDocuments=${calculateTeamDocuments(price.baseDocuments, price.title)}&numberOfQuestions=${calculateTeamQuestions(price.baseQuestions, price.title)}&currency=${currency}`
                  : `../checkout/${price.id}?currency=${currency}`
                }
                className="btn btn-primary block w-full"
              >
                {price.is_free || price.price == 0 ? "Buy Now" : "Buy"}
              </Link>
            )
          ) : (
            <Link
                to={"../login"}
                className="btn btn-primary block w-full"
              >
                Login
              </Link>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <section id="pricing" className="relative overflow-hidden bg-white pb-150 pt-20 dark:bg-dark-300 z-1">
        <div className="container">
          <div className="mx-auto mb-12 max-w-[475px] text-center">
            <div>
              <p className="section-tagline">Our Pricing</p>
              <h2>Choose the right plan for you</h2>
            </div>

            <div className="pricing mt-8">
              <label className="relative z-[110] inline-flex cursor-pointer items-center">
                <span className="mr-2.5 text-base font-semibold text-paragraph dark:text-white">
                  Preset Packs
                </span>
                <input
                  type="checkbox"
                  id="priceCheck"
                  className="peer sr-only"
                  onChange={() => setIsCustom(!isCustom)}
                />
                <div className="relative h-[34px] w-15 rounded-[20px] bg-paragraph before:absolute before:left-1/2 before:top-1/2 before:h-[calc(100%-10px)] before:w-[calc(100%-10px)] before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-[20px] before:border before:border-dashed before:border-white/40 before:content-[''] after:absolute after:start-[5px] after:top-1/2 after:h-6 after:w-6 after:-translate-y-1/2 after:rounded-full after:bg-primary after:transition-all after:content-[''] peer-checked:after:start-[7px] peer-checked:after:translate-x-full"></div>
                <span className="ms-2.5 text-base font-semibold text-paragraph dark:text-white">
                  Custom Pack
                </span>
              </label>
            </div>
          </div>

          <div className="relative md:z-10">
            <div className="absolute left-1/2 top-25 -translate-x-1/2 -translate-y-1/2 bg-[url('/images/price-gradient.png')] bg-contain bg-center bg-no-repeat p-[350px] opacity-70 md:hidden"></div>

            {isCustom ? (
              <div className="flex justify-center">
                <CustomPricingCard
                  onPriceChange={(price: any) => {
                    console.log(price);
                  }}
                  currency={currency}
                />
              </div>
            ) : (
              <div className="relative flex items-center gap-5 max-lg:flex-col max-md:z-10">
                {PricingData.map((price, index) => renderPricingCard(price))}
              </div>
            )}
          </div>

          <div className="mt-20 text-center">
            <h2 className="mb-12">Buying for a team?</h2>
            <div className="relative flex items-center gap-5 max-lg:flex-col max-md:z-10">
              {teamPricingData.map((price, index) => renderPricingCard(price, true))}
            </div>
          </div>
        </div>
      </section>
      <LoginRegisterModel
        title="Please Sign-in to continue"
        onLogin={() => close()}
      />
    </div>
  );
}