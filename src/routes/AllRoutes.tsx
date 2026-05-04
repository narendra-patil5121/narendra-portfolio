import Navbar from "../componets/Navbar";
import Hero from "../componets/Hero";
import About from "../componets/About";
import Skills from "../componets/Skills";
import Project from "../componets/Project";
import Footer from "../componets/Footer";

export default function AllRoutes() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Project />
        <Footer />
      </main>
    </>
  );
}
