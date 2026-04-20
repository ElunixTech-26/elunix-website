import Cta from "./components/cta/Cta";
import Hero from "./components/hero/Hero";
import Portfolio from "./components/portoflio/Portfolio";
import Process from "./components/process/Processo";
import Seo from "./components/seo/Seo";
import Services from "./components/services/Services";

export default function App(){
  return (

    <>
      <Hero />
      <Services />
      <Portfolio />
      <Process />
      {/* testimonials */}
      <Seo />
      {/* sobre mim */}
      <Cta />
    </>

  )
}