import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import TherapyCategories from "@/components/home/TherapyCategories";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyUsSection from "@/components/home/WhyUsSection";
import RecoverySteps from "@/components/home/RecoverySteps";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import MarqueeSection from "@/components/home/MarqueeSection";
import AppointmentSection from "@/components/home/AppointmentSection";

const Index = () => (
  <Layout>
    <Helmet>
      <title>Apex Rehab | Physiotherapy & Rehabilitation Clinic in Mississauga</title>
      <meta name="description" content="Expert physiotherapy, chiropractic care, massage therapy, and osteopathy in Mississauga, Ontario. Insurance accepted. Book your appointment today." />
    </Helmet>
    <HeroSection />
    <StatsSection />
    <TherapyCategories />
    <ServicesGrid />
    <WhyUsSection />
    <RecoverySteps />
    <TestimonialsSection />
    <MarqueeSection />
    <AppointmentSection />
  </Layout>
);

export default Index;