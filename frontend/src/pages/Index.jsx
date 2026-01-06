import Layout from "../components/layout/Layout";
import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import HowItWorks from "../components/home/HowItWorks";
import Products from "../components/home/Products";
import Testimonials from "../components/home/Testimonials";
import QuickLinks from "../components/home/QuickLinks";
import CTA from "../components/home/CTA";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <Features />
      <Products />
      <HowItWorks />
      <QuickLinks />
      <Testimonials />
      <CTA />
    </Layout>
  );
};

export default Index;
