import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { queryClient } from "./lib/queryClient";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import AboutUs from "@/pages/AboutUs";
import Services from "@/pages/Services";
import OurCenters from "@/pages/OurCenters";
import Clients from "@/pages/Clients";
import Contact from "@/pages/Contact";
import Leadership from "@/pages/Leadership";
import EmployeeTestimonials from "@/pages/EmployeeTestimonials";
import ClientTestimonials from "@/pages/ClientTestimonials";
import WhyRuralShores from "@/pages/WhyRuralShores";
import Acknowledgements from "@/pages/Acknowledgements";
import SocialImpact from "@/pages/SocialImpact";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about-us" component={AboutUs} />
        <Route path="/services-1" component={Services} />
        <Route path="/our-centers" component={OurCenters} />
        <Route path="/clients" component={Clients} />
        <Route path="/contact" component={Contact} />
        <Route path="/leadership" component={Leadership} />
        <Route path="/employee-testimonials" component={EmployeeTestimonials} />
        <Route path="/client-testimonials" component={ClientTestimonials} />
        <Route path="/why-ruralshores" component={WhyRuralShores} />
        <Route path="/acknowlegements" component={Acknowledgements} />
        <Route path="/general-3" component={SocialImpact} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
