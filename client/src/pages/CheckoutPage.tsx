import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import BasePage from "./layouts/BasePage";
import Heading from "../components/Heading";
import {
  useAvailablePaymentMethods,
  useDemo,
  usePlan,
  useSettings,
} from "../hooks";
import SectionLoading from "../components/SectionLoading";
import { Card } from "react-bootstrap";
import PayPalIcon from "../components/icons/PayPalIcon";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved } from "@fortawesome/free-solid-svg-icons";
import SuperButton from "../components/SuperButton";
import { toast } from "react-toastify";
import { subscribeToFreePlan } from "../api/account";
import { useUser } from "@/hooks/auth";
import { teamPricingData } from '@/components/PricingCards';
import { PricingData } from "@/data/data";

// Updated plans with currency support
const plans = [
  {
    id: "1",
    name: "Test",
    price: {
      EUR: 2.75,
      USD: 2.99,
      AUD: 4.59,
      CAD: 4.05,
      JPY: 463,
      SEK: 33.15,
      PLN: 12.20,
      BGN: 5.38,
      DKK: 20.52,
      CZK: 72.45,
      HUF: 1188,
      NZD: 5.09,
      NOK: 32.44,
      GBP: 2.36,
      AED: 10.98,
      JOD: 2.12,
      KWD: 0.92,
      BHD: 1.13,
      SAR: 11.21,
      QAR: 10.89,
      OMR: 1.15
    },
    priceList: [
      { name: "5 Documents" },
      { name: "Max document size: 10MB/pdf" },
      { name: "50 document questions" },
    ],
    documents: 5,
    size: "10MB",
    questions: 50,
  },
  {
    id: "2",
    name: "Basic",
    price: {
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
    documents: 10,
    size: "15MB",
    questions: 150,
  },
  {
    id: "3",
    name: "Intermediate",
    price: {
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
    documents: 20,
    size: "20MB",
    questions: 250,
  },
  {
    id: "4",
    name: "Advanced",
    price: {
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
    documents: 40,
    size: "35MB",
    questions: 400,
  },
  {
    id: "5",
    name: "Professional",
    price: {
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
    documents: 70,
    size: "50MB",
    questions: 700,
  },
];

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

const userMultipliers = {
  1: 1, 2: 1.7, 3: 2.4, 4: 3, 5: 3.5, 6: 3.9, 7: 4.19, 8: 4.4
};

// Helper functions
const getCurrencySymbol = (currency: string) => {
  return currencySymbols[currency as keyof typeof currencySymbols] || currency;
};

const getCurrencyFlag = (currency: string) => {
  return currencyFlags[currency as keyof typeof currencyFlags] || "";
};

export default function CheckoutPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { isDemo } = useDemo();
  const { isLoading, settings } = useSettings();
  const price = searchParams.get("price");
  const { isLoading: isPaymentMethodsLoading, paymentMethods } = useAvailablePaymentMethods();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [isProcessingPayment, setProcessingPayment] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const teamPlan = searchParams.get("teamPlan");
  
  // Get currency from URL params or localStorage
  const [currency, setCurrency] = useState(() => 
    searchParams.get("currency") || localStorage.getItem('currency') || 'USD'
  );

  // Listen for currency changes
  useEffect(() => {
    const handleCurrencyChange = (e: CustomEvent) => {
      setCurrency(e.detail);
    };

    window.addEventListener('currencyChange', handleCurrencyChange as EventListener);
    return () => {
      window.removeEventListener('currencyChange', handleCurrencyChange as EventListener);
    };
  }, []);
  
  let planId = id || "";

  if (teamPlan !== null) {
    const teamPlanData = teamPricingData.find(plan => plan.title.toLowerCase() === teamPlan.toLowerCase());
    if (teamPlanData) {
      planId = teamPlanData.id.toString();
    }
  }

  const { isLoading: isPlanLoading, plan } = usePlan(planId, price);
  const { user } = useUser();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const isCustom = useMemo(() => {
    return id === "0" || searchParams.get("teamPlan") !== null;
  }, [id, searchParams]);

  const numberOfUsers = parseInt(searchParams.get("numberOfUsers") || "1");

  const planDetails = useMemo(() => {
    const teamPlanName = searchParams.get("teamPlan");
    const isTeamPlan = teamPlanName !== null;
  
    let basePlan;
    if (isTeamPlan) {
      basePlan = teamPricingData.find(plan => plan.title === teamPlanName) || {
        title: teamPlanName || "Custom Team Plan",
        basePrice: {
          EUR: parseFloat(searchParams.get("price") || "0"),
          USD: parseFloat(searchParams.get("price") || "0") * 1.09 // Default conversion rate
        },
        priceList: [
          { name: `${searchParams.get("numberOfDocuments") || "0"} Documents` },
          { name: `Max document size: ${searchParams.get("pdfSize") || "0MB"}/pdf` },
          { name: `${searchParams.get("numberOfQuestions") || "0"} document questions` },
        ],
      };
    } else {
      basePlan = plans.find((p) => p.id === id) || {
        name: searchParams.get("planName") || "Custom",
        price: {
          EUR: parseFloat(searchParams.get("price") || "0"),
          USD: parseFloat(searchParams.get("price") || "0") * 1.09
        },
        documents: parseInt(searchParams.get("numberOfDocuments") || searchParams.get("numberOfPDFs") || "0"),
        questions: parseInt(searchParams.get("numberOfQuestions") || "0"),
        size: searchParams.get("pdfSize") || "0MB",
      };
    }
  
    const userMultiplier = userMultipliers[numberOfUsers as keyof typeof userMultipliers] || 1;
  
    let pricePerUser = isTeamPlan 
      ? basePlan.basePrice[currency as keyof typeof basePlan.basePrice] 
      : basePlan.price[currency as keyof typeof basePlan.price];
    let totalPrice = pricePerUser * userMultiplier;
    
    return {
      name: isTeamPlan ? basePlan.title : basePlan.name,
      isTeamPlan,
      pricePerUser: pricePerUser.toFixed(2),
      totalPrice: totalPrice.toFixed(2),
      totalDocuments: isTeamPlan 
        ? parseInt(basePlan.priceList[0].name.split(' ')[0]) * numberOfUsers
        : basePlan.documents * numberOfUsers,
      totalQuestions: isTeamPlan
        ? parseInt(basePlan.priceList[2].name.split(' ')[0]) * numberOfUsers
        : basePlan.questions * numberOfUsers,
      size: isTeamPlan 
        ? basePlan.priceList[1].name.split(': ')[1].split('/')[0]
        : basePlan.size,
    };
  }, [id, searchParams, numberOfUsers, currency]);

  const handlePayment = () => {
    if (isDemo)
      return toast.success("This action isn't allowed on the demo mode!");

    setProcessingPayment(true);
    
    // For hardcoded plans, use our local data instead of the API plan
    const localPlan = plans.find(p => p.id === id);
    
    if (!plan && !localPlan) {
      console.log("No plan found, planId:", planId);
      setProcessingPayment(false);
      return;
    }
    
    // Use local plan data if available, otherwise use API plan
    const planToUse = localPlan || plan;
    
    console.log("Plan data:", planToUse);
    console.log("Using local plan:", !!localPlan);
    console.log("PlanDetails:", planDetails);
    
    // For local hardcoded plans, they are never free (price > 0)
    const isFree = localPlan ? false : (plan?.is_free || plan?.price == 0);
    
    if (isFree) {
      console.log("Taking free plan route");
      subscribeToFreePlan(id || "")
        .then((data: any) => {
          if (data?.errors) return toast.error(data.message);
          toast.success("Subscribed Successfully.");
          return navigate("/account/settings/subscription", { replace: true });
        })
        .catch((err) => {
          if (err.response?.data?.message)
            toast.error(err.response?.data?.message);
          else toast.error(err);
        })
        .finally(() => {
          setProcessingPayment(false);
        });
    } else {
      console.log("Taking paid plan route");
      fetch("https://file-energy-api.vercel.app/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userEmail: user.email,
          planName: planDetails.name,
          price: parseFloat(planDetails.totalPrice),
          numberOfPDFs: planDetails.totalDocuments,
          numberOfQuestions: planDetails.totalQuestions,
          pdfSize: parseFloat(planDetails.size),
          numberOfUsers: numberOfUsers,
          currency: currency,  // Added currency to the request
        }),
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("Network response was not ok");
          }
          return response.json();
        })
        .then((data) => {
          window.location.href = data.url;
        })
        .catch((err) => {
          toast.error("Payment processing failed: " + err.message);
        })
        .finally(() => setProcessingPayment(false));
    }
  };

  if (isLoading || isPlanLoading || (plan && !Object.keys(plan).length)) {
    return <SectionLoading center={true} />;
  }

  return (
    <BasePage>
      <Heading title="Checkout" subTitle="Home > Checkout"></Heading>
      <section className="container py-5">
        <div className="row">
          <div className="col-md-8">
            <Card border="light mb-4 rounded-4 shadow-sm">
              <Card.Body className="p-4">
                <Card.Title className="mb-4">PAYMENT METHODS</Card.Title>
                {isPaymentMethodsLoading ? (
                  <SectionLoading center={true} />
                ) : (
                  <>
                    {!paymentMethods?.length ? (
                      <span>No available payment methods.</span>
                    ) : (
                      <span>Select your favorite payment method:</span>
                    )}
                    <div className="row row-cols-1 row-cols-md-2 g-3 mt-2">
                      {paymentMethods?.map((method: any, i: number) => (
                        <div className="col" key={i}>
                          <div
                            onClick={() => setSelectedPaymentMethod(method.type)}
                            className={[
                              "payment-method",
                              selectedPaymentMethod === method.type && "active",
                            ].join(" ")}
                          >
                            {method.type === "PAYPAL" ? (
                              <PayPalIcon />
                            ) : method.type === "STRIPE" ? (
                              <div className="flex items-center justify-center gap-5">
                                <img
                                  src="https://file.energy/mc.png"
                                  alt="Master Card"
                                  style={{
                                    display: "inline",
                                    flexShrink: 0,
                                    width: "64px",
                                    height: "44px",
                                    position: "relative",
                                    marginRight: "20px",
                                  }}
                                />
                                <img
                                  src="https://file.energy/visa.png"
                                  alt="Visa"
                                  style={{
                                    width: "100px",
                                    height: "32px",
                                  }}
                                />
                              </div>
                            ) : (
                              ""
                            )}
                            <input
                              className="form-check-input"
                              type="radio"
                              checked={selectedPaymentMethod === method.type}
                              onChange={() => {}}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </Card.Body>
            </Card>
          </div>
          <div className="col-md-4">
            <Card border="light" className="mb-4 rounded-4 shadow-sm">
              <Card.Title className="p-3 h5">ORDER SUMMARY</Card.Title>
              <Card.Body className="p-4">
                <div className="d-flex flex-column">
                  <span className="mb-2">
                    {planDetails.name} plan
                  </span>
                  {planDetails.isTeamPlan && (
                    <span className="mb-2">
                      Number of users: <strong>{numberOfUsers}</strong>
                    </span>
                  )}
                  <span className="mb-2">
                    Total documents: <strong>{planDetails.totalDocuments}</strong>
                  </span>
                  <span className="mb-2">
                    Total questions: <strong>{planDetails.totalQuestions}</strong>
                  </span>
                  <span className="mb-2">
                    Document size: <strong>{planDetails.size}</strong>
                  </span>
                </div>
                {planDetails.isTeamPlan && (
                  <div className="d-flex justify-content-between align-items-center mt-4">
                    <span>Price per user:</span>
                    <span>
                      {getCurrencyFlag(currency)} {getCurrencySymbol(currency)}
                      {planDetails.pricePerUser}
                    </span>
                  </div>
                )}
                <hr />
                <Card.Title>
                  <div className="d-flex justify-content-between align-items-center mt-4">
                    <span>Total Price:</span>
                    <span>
                      {getCurrencyFlag(currency)} {getCurrencySymbol(currency)}
                      {planDetails.totalPrice}
                    </span>
                  </div>
                </Card.Title>
              </Card.Body>
            </Card>
            
            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                id="termsCheckbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="termsCheckbox">
                I agree with <a href="https://file.energy/terms" target="_blank" style={{ textDecoration: 'underline'}} rel="noopener noreferrer">Terms & Conditions</a>
              </label>
            </div>
            
            <SuperButton
              onClick={handlePayment}
              className="btn btn-primary btn-lg btn-block"
              isLoading={isProcessingPayment}
              disabled={!selectedPaymentMethod || !termsAccepted}
            >
              Pay Now
            </SuperButton>
            <p className='opacity-20 text-center mt-2' style={{ opacity: "30%"}}>BRAINBOP LTD | support@file.energy</p>
            <p className='opacity-20 text-center mt-2' style={{ opacity: "30%"}}>50 Gilbert Road, Smethwick, England, B66 4PY</p>
            <p className='opacity-20 text-center mt-2' style={{ opacity: "30%"}}>Brainbop +447700182748</p>
            <Card border="light" className="mb-4 rounded-4 shadow-sm mt-4">
              <Card.Body className="p-4">
                <div className="row row-cols-2">
                  <div className="col-2">
                    <FontAwesomeIcon
                      icon={faShieldHalved}
                      className="display-5"
                    />
                  </div>
                  <div className="col-10">
                    <Card.Title className="h5">SSL PROTECTION.</Card.Title>
                    <span className="text-muted">
                      Your information is protected by 256-bit encryption.
                    </span>
                  </div>
                </div>
              </Card.Body>
            </Card>
          </div>
        </div>
      </section>
    </BasePage>
  );
}