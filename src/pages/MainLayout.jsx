import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import NewProducts from "../components/NewProducts";
import PortfolioGrid from "../components/PortfolioGrid";
import VastuSection from "../components/VastuSection";
import Team from "../components/Team";
import Testimonials from "../components/Testimonials";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

function MainLayout() {
  return (
    <>
      <Header />
      <Hero />
      <NewProducts />
      <PortfolioGrid />
      <VastuSection />
      <Team />
      <Testimonials />
      <ContactForm />
      <Footer />
    </>
  );
}

export default MainLayout;
