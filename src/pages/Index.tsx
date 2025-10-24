import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import WhyChooseUs from "@/components/WhyChooseUs";
import DoctorShowcase from "@/components/DoctorShowcase";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <HowItWorks />
      <WhyChooseUs />
      <DoctorShowcase />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default Index;
