import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Programs from "./components/Programs";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import { Toaster } from "./components/ui/sonner";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="App font-sans antialiased text-brand-dark bg-brand-bg selection:bg-brand-primary selection:text-brand-dark">
      <Navbar onOpenModal={() => setIsModalOpen(true)} />
      <Hero onOpenModal={() => setIsModalOpen(true)} />
      <Stats />
      <About />
      <Programs onOpenModal={() => setIsModalOpen(true)} />
      <Testimonials />
      <Gallery />
      <Contact />
      <Footer />
      
      <BookingModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
      <Toaster />
    </div>
  );
}

export default App;
