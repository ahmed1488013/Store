import About from "./about/About";
import Contact from "./Contact/Contact";
import Hero from "./hero/Hero";
import ProductDisplay from "./product/Product";

const Homepage = () => {
  return (
    <div>
      <Hero />
      <About />
      <ProductDisplay  />
      <Contact />
    </div>
  );
};

export default Homepage;
