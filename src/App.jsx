import { Branding } from "./components/branding";
import { BulletPoints } from "./components/bulletPoints";
import { CallToAction } from "./components/callToAction";
import { Features } from "./components/features";
import { Footer } from "./components/footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Pricing } from "./components/princing";

function App() {
  return (
    <div>
      <Header/>
      <Hero/>
      <Branding/>
      <Features/>
      <CallToAction/>
      <BulletPoints/>
      <Pricing/>
      <CallToAction minify/>
      <Footer/>
    </div>
  )
}

export default App;
