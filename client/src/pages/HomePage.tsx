import { useEffect, useState, useRef } from "react";
import BasePage from "./layouts/BasePage";

export default function HomePage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const iframeRef = useRef(null);

  useEffect(() => {
    const handleMessage = (event) => {
     // Update the URL without redirecting
     const newPath = event.data;
     if (newPath.startsWith("/blog/")) {
       window.history.pushState({}, '', newPath);
       window.scrollTo(0, 0);
       // Send a message to the iframe to scroll to the top
       if (iframeRef.current) {
         iframeRef.current.contentWindow.postMessage("scrollToTop", "https://file-energy-landing.vercel.app/");
       }
     }
    };

    window.addEventListener("message", handleMessage);

    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return (
    <BasePage>
      <iframe
        ref={iframeRef}
        width="100%"
        height="4980px"
        src="https://file-energy-landing.vercel.app/"
        style={{ overflow: "hidden" }}
      />
    </BasePage>
  );
}
