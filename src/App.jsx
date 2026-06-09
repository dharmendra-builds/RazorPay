import Navbar from "./components/Navbar"
import HeroSection from "./components/HeroSection"
import FeatureSection1 from "./components/FeatureSection1"
import FeatureSection2 from "./components/FeatureSection2"
import AdditionalFeature from "./components/AdditionalFeatures"
import CoreFeatures from "./components/CoreFeatures"
import JoinRazorPay from "./components/JoinRazorPay"
import Testimonial from "./components/Testimonial"
import CTA from "./components/CTA"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="overflow-x-hidden">
     <Navbar />
     <HeroSection />
     <FeatureSection1 />
     <FeatureSection2 />
     <AdditionalFeature />
     <CoreFeatures />
     <JoinRazorPay />
     <Testimonial />
     <CTA /> 
     <Footer />
    </div> 
  )
}

export default App
