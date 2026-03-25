import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import Team from "./pages/Team";
import TeamMemberProfile from "./pages/TeamMemberProfile";

import CorporateErgonomics from "./pages/CorporateErgonomics";
import SeniorCareTeleRehab from "./pages/SeniorCareTeleRehab";
import CorporateHealth from "./pages/CorporateHealth";
import SeniorCareTeleRehab2 from "./pages/SeniorCareTeleRehab2";
import BookAppointment from "./pages/BookAppointment";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/team" element={<Team />} />
          <Route path="/team/:slug" element={<TeamMemberProfile />} />
          <Route path="/blog" element={<Blog />} />
          
          <Route path="/services/corporate-ergonomics" element={<CorporateErgonomics />} />
          <Route path="/services/senior-care-telerehab" element={<SeniorCareTeleRehab />} />
          <Route path="/corporate-health" element={<CorporateHealth />} />
          <Route path="/seniorcare-tele-rehab" element={<SeniorCareTeleRehab2 />} />
          <Route path="/book-appointment" element={<BookAppointment />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </HelmetProvider>
);

export default App;
