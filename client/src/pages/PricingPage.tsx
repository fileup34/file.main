import Heading from "@components/Heading"
import PricingCards from "@components/PricingCards"
import { useState } from "react"
import BasePage from "./layouts/BasePage"

export default function PricingPage() {
  const [custom, setCustom] = useState(false)

  return (
    <BasePage>
      {/* <div className="d-flex justify-content-center mt-5 mb-3">
                    <div className="btn-group btn-group-sm">
                        <button type="button" className={["btn btn-primary", custom && "active"].join(" ")} onClick={() => setCustom(false)}><b>Subscriptions</b></button>
                        <button type="button" className={["btn btn-primary", !custom && "active"].join(" ")} onClick={() => setCustom(true)}><b>Custom</b></button>
                    </div>
                </div> */}

      <PricingCards custom={custom} />
    </BasePage>
  )
}
