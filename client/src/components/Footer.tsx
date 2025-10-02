import { PageType } from "@/utils/types"
import { Link } from "react-router-dom"
import { usePages } from "../hooks"
import { useLCInfo, useSettings } from "../hooks"
import Logo from "./Logo"
import { SocialIcon } from 'react-social-icons'

export default function Footer() {
  const { settings } = useSettings()
  const { isLoading, isError, error, pages } = usePages()

  return (
    <div>
      <footer className="relative overflow-hidden border-t border-gray bg-white dark:bg-dark-300 z-10">
        <div className="container">
          <div className="flex items-center justify-center gap-4 mt-20">
            <SocialIcon url="https://x.com/file__energy" style={{width: "30px", height: "30px"}} />
            <SocialIcon url="https://www.facebook.com/profile.php?id=61562484908159" style={{width: "30px", height: "30px"}} />
            <SocialIcon url="https://www.instagram.com/file__energy" style={{width: "30px", height: "30px"}} />
          </div>
          <div className="mt-5 flex items-center justify-center gap-5">
            <p>Safe payments with</p>
            <img
              src="https://file.energy/visa.png"
              alt="Visa"
              style={{
                width: "100px",
                height: "32px",
              }}
            />
            <img
              src="https://file.energy/mc.png"
              alt="Master Card"
              style={{
                display: "inline",
                flexShrink: 0,
                width: "64px",
                height: "44px",
                position: "relative",
                top: "-6px",
                marginRight: "20px",
              }}
            />
            
          </div>
          <div className="py-10 max-lg:text-center">
            <div className="flex max-lg:flex-col lg:items-center">
              <p className="max-lg:mb-10" style={{ maxWidth: 600}}>{new Date().getUTCFullYear()} &copy; BRAINBOP LTD <br/>
               <span className="opacity-30" style={{ fontSize: 14, display: "block", lineHeight: "19px", opacity: 0.3, marginBottom: 14}}>For UK and ROW customers, services are provided by BRAINBOP LTD | 50 Gilbert Road, Smethwick, England, B66 4PY (15835241)</span>
               <span className="opacity-30" style={{ fontSize: 14, display: "block", lineHeight: "19px", opacity: 0.3}}>For EEA customers, services are provided by БРЕЙНБОП ЕООД | Bulgaria, Sofia (city), Triaditsa district, 48 Vitosha Blvd, Ground floor, 1000 Sofia  (EIK 207653828)| support@file.energy</span></p>
              <ul className="flex items-center gap-15 max-lg:justify-center  lg:ml-auto">
                
                {/* <li>
                  <a
                    href="https://www.trustpilot.com/review/file.energy"
                    className="relative inline-block overflow-hidden text-base capitalize text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500  before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white"
                  >
                    LinkedIn
                  </a>
                </li> */}
                <li>
                  <a
                    href="/privacy"
                    className="relative inline-block overflow-hidden text-base capitalize text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500  before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="relative inline-block overflow-hidden text-base capitalize text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500  before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white"
                  >
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a
                    href="/data-protection-policy"
                    className="relative inline-block overflow-hidden text-base capitalize text-paragraph before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:origin-right before:scale-x-0 before:bg-paragraph before:transition-transform before:duration-500  before:content-[''] before:hover:origin-left before:hover:scale-x-100 dark:text-white dark:before:bg-white"
                  >
                    Data Protection Policy
                  </a>
                </li>
                
                <li>
                  <Logo settings={settings} className="navbar-brand" to="/" />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
