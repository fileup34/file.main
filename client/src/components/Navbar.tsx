import { faBarsStaggered } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { IconLayoutDashboard, IconLogout, IconUser } from "@tabler/icons-react"
import { memo, useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { useLCInfo, useSettings } from "../hooks"
import { useUser } from "../hooks/auth"
import AvatarPalceholder from "./AvatarPalceholder"
import Logo from "./Logo"
import TablerIcon from "./TablerIcon"
import { cn } from "@/utils/cn"
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'

const CurrencySelect = memo(function CurrencySelect() {
  const [currency, setCurrency] = useState(() => localStorage.getItem('currency') || 'USD')

  // Currency mappings for display
  const currencyDisplayMap = {
    'EUR': '🇪🇺 EUR',
    'AUD': '🇦🇺 AUD',
    'CAD': '🇨🇦 CAD',
    'JPY': '🇯🇵 JPY',
    'SEK': '🇸🇪 SEK',
    'PLN': '🇵🇱 PLN',
    'BGN': '🇧🇬 BGN',
    'DKK': '🇩🇰 DKK',
    'CZK': '🇨🇿 CZK',
    'HUF': '🇭🇺 HUF',
    'NZD': '🇳🇿 NZD',
    'NOK': '🇳🇴 NOK',
    'USD': '🇺🇸 USD',
    'GBP': '🇬🇧 GBP',
    'AED': '🇦🇪 AED',
    'JOD': '🇯🇴 JOD',
    'KWD': '🇰🇼 KWD',
    'BHD': '🇧🇭 BHD',
    'SAR': '🇸🇦 SAR',
    'QAR': '🇶🇦 QAR',
    'OMR': '🇴🇲 OMR'
  }

  const handleCurrencyChange = (event) => {
    const newCurrency = event.target.value
    setCurrency(newCurrency)
    localStorage.setItem('currency', newCurrency)
    window.dispatchEvent(new CustomEvent('currencyChange', { detail: newCurrency }));
  }
  return (
    <Select
      value={currency}
      onChange={handleCurrencyChange}
      renderValue={(value) => currencyDisplayMap[value] || value}
      IconComponent={KeyboardArrowDownIcon}
      sx={{
        height: '40px',
        minWidth: '100px',
        marginTop: '25px',
        backgroundColor: 'transparent',
        '& .MuiSelect-select': {
          paddingTop: '5px',
          paddingBottom: '5px',
          paddingLeft: '16px',
          paddingRight: '32px',
          fontFamily: 'Inter',
          fontSize: '16px',
          fontWeight: 500,
          color: 'inherit',
        },
        '& .MuiOutlinedInput-notchedOutline': {
          border: 'none',
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          border: 'none',
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          border: 'none',
        },
        '& .MuiSelect-icon': {
          color: 'inherit',
        },
      }}
      MenuProps={{
        PaperProps: {
          sx: {
            borderRadius: '12px',
            marginTop: '8px',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
            '& .MuiMenuItem-root': {
              fontFamily: 'Inter',
              fontSize: '16px',
              fontWeight: 500,
              padding: '8px 16px',
            },
          },
        },
      }}
    >
      <MenuItem value="EUR">🇪🇺 EUR</MenuItem>
      <MenuItem value="AUD">🇦🇺 AUD</MenuItem>
      <MenuItem value="CAD">🇨🇦 CAD</MenuItem>
      <MenuItem value="JPY">🇯🇵 JPY</MenuItem>
      <MenuItem value="SEK">🇸🇪 SEK</MenuItem>
      <MenuItem value="PLN">🇵🇱 PLN</MenuItem>
      <MenuItem value="BGN">🇧🇬 BGN</MenuItem>
      <MenuItem value="DKK">🇩🇰 DKK</MenuItem>
      <MenuItem value="CZK">🇨🇿 CZK</MenuItem>
      <MenuItem value="HUF">🇭🇺 HUF</MenuItem>      <MenuItem value="NZD">🇳🇿 NZD</MenuItem>
      <MenuItem value="NOK">🇳🇴 NOK</MenuItem>
      <MenuItem value="USD">🇺🇸 USD</MenuItem>
      <MenuItem value="GBP">🇬🇧 GBP</MenuItem>
      <MenuItem value="AED">🇦🇪 AED</MenuItem>
      <MenuItem value="JOD">🇯🇴 JOD</MenuItem>
      <MenuItem value="KWD">🇰🇼 KWD</MenuItem>
      <MenuItem value="BHD">🇧🇭 BHD</MenuItem>
      <MenuItem value="SAR">🇸🇦 SAR</MenuItem>
      <MenuItem value="QAR">🇶🇦 QAR</MenuItem>
      <MenuItem value="OMR">🇴🇲 OMR</MenuItem>
    </Select>
  )
})

export default memo(function Navbar() {
  const { isExtendedLicense } = useLCInfo()
  const { settings } = useSettings()
  const { isAuthenticated, user, isAdmin } = useUser()
  const [sticky, setSticky] = useState(false)

  const handleStickyNavbar = () => {
    if (window.scrollY >= 20) {
      setSticky(true)
    } else {
      setSticky(false)
    }
  }

  useEffect(() => {
    window.addEventListener("scroll", handleStickyNavbar)
    return () => {
      window.removeEventListener("scroll", handleStickyNavbar)
    }
  }, [])

  useEffect(() => {
    //@ts-ignore
    window.Intercom && window.Intercom("boot", {
      api_base: "https://api-iam.intercom.io",
      app_id: "rwtvlux0",
      user_id: user.id,
      name: user.name,
      email: user.email,
      created_at: user.createdAt,
    });
  }, [isAuthenticated, user])

  return (
    <header
      className={cn("fixed left-0 top-0 z-50 w-full bg-transparent pt-8 transition-all duration-500 max-md:z-[500]", sticky ? "nav-sticky" : "")}
    >
      <nav className="container flex items-center">
        <div className="nav-logo xl:min-w-[266px]">
          <Logo settings={settings} className="navbar-brand" to="/" />
        </div>
        <ul className="nav-list mx-auto hidden rounded-large lg:flex [&>*:not(:last-child)]:me-1 mt-[10px]" style={{ marginTop: "10px" }}>
          <li>
            <a
              href="/how-to"
              className={cn(
                "flex navitem items-center border border-white border-transparent rounded-large border-transparent hover:border-width-[10] py-[5px] font-Inter text-base font-medium capitalize leading-8 text-paragraph transition-colors duration-500 hover:border-borderColor hover:bg-white hover:duration-500 dark:text-white dark:hover:border-borderColor/10 dark:hover:bg-dark-200 lg:px-4 xl:"
              )}
              style={{ paddingLeft: "1.25rem", paddingRight: "1.25rem" }}
            >
              How to use
            </a>
          </li>
          {isExtendedLicense && (
            <li>
              <a
                href="/pricing"
                className={cn(
                  "flex navitem items-center border border-white border-transparent rounded-large border-transparent hover:border py-[5px] font-Inter text-base font-medium capitalize leading-8 text-paragraph transition-colors duration-500 hover:border-borderColor hover:bg-white hover:duration-500 dark:text-white dark:hover:border-borderColor/10 dark:hover:bg-dark-200 lg:px-4 xl:"
                )}
                style={{ paddingLeft: "1.25rem", paddingRight: "1.25rem" }}
              >
                Pricing
              </a>
            </li>
          )}
          <li>
            <a
              href="/playground"
              className={cn(
                "flex navitem items-center border border-white border-transparent rounded-large border-transparent hover:border py-[5px] font-Inter text-base font-medium capitalize leading-8 text-paragraph transition-colors duration-500 hover:border-borderColor hover:bg-white hover:duration-500 dark:text-white dark:hover:border-borderColor/10 dark:hover:bg-dark-200 lg:px-4 xl:"
              )}
              style={{ paddingLeft: "1.25rem", paddingRight: "1.25rem" }}
            >
              Playground
            </a>
          </li>
          <li>
            <a
              href="/contact"
              className={cn(
                "flex navitem items-center border border-white border-transparent rounded-large border-transparent hover:border-width-[10] py-[5px] font-Inter text-base font-medium capitalize leading-8 text-paragraph transition-colors duration-500 hover:border-borderColor hover:bg-white hover:duration-500 dark:text-white dark:hover:border-borderColor/10 dark:hover:bg-dark-200 lg:px-4 xl:"
              )}
              style={{ paddingLeft: "1.25rem", paddingRight: "1.25rem" }}
            >
              Contact
            </a>
          </li>
        </ul>

        <div className="ml-auto flex items-center gap-4">
          <CurrencySelect />
          
          {isAuthenticated ? (
            <div className="btn-group avatar-dropdown" style={{ marginTop: "20px" }}>
              <button
                className="btn hover:text-white dropdown-toggle d-flex align-items-center gap-2"
                data-bs-toggle="dropdown"
                data-bs-display="static"
                aria-expanded="false"
              >                <AvatarPalceholder username={user.username} size={45} /> Hi, {user.username}
              </button>
              <div className="dropdown-menu dropdown-menu-lg-end dropdown-menu-dark">
                {isAdmin && (
                  <Link className="dropdown-item" to="/admin/">
                    <TablerIcon icon={IconLayoutDashboard} /> Dashboard
                  </Link>
                )}
                <Link to="/account/settings" className="dropdown-item">
                  <TablerIcon icon={IconUser} /> Profile
                </Link>
                <hr className="dropdown-divider" />
                <Link to="/logout" className="dropdown-item">
                  <TablerIcon icon={IconLogout} /> Logout
                </Link>
              </div>
            </div>
          ) : (
            <ul className="flex items-center max-lg:hidden [&>*:not(:last-child)]:me-2.5">
              <li>
                <a href="https://file.energy/login" className="btn btn-navbar btn-sm">
                  Sign In
                </a>
              </li>
              <li>
                <a href="https://file.energy/register" className="btn btn-navbar btn-sm">
                  Sign Up
                </a>
              </li>
            </ul>
          )}
        </div>
      </nav>
    </header>
  )
})