import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Dashboard from "./components/Dashboard";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { SiteWrapper, GlobalStyle } from "./styles";

function App() {
  return (
    <SiteWrapper>
      <GlobalStyle />
      <Header />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Dashboard />
      <Contact />
      <Footer />
    </SiteWrapper>
  );
}

export default App;
