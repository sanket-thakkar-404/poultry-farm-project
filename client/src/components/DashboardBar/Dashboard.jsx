import ServicesSection from "./serviceSection";
import { ImageSlider } from "./silderbar";
import AboutUs from "../AboutUs/AboutUs"
import ContactUs from "../ContactUs/ContactUs";
import Footer from "../Footer/Footer";

function DashBoard () {
  return (
    <div>
      
    <ImageSlider/>
    <ServicesSection/>

    <AboutUs/>
    <ContactUs/>
    <Footer/>
    </div>
  )
}

export default DashBoard;