import { useEffect } from "react";
import { useLocation } from "react-router";
import Hero from "../../components/Hero/Hero";
import Categories from "../../components/Categories/Categories";
import Products from "../../components/Products/Products";

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const section = document.querySelector(location.hash);
      if (section) {
        section.scrollIntoView();
      }
    }
  }, [location]);

  return (
    <>
      <Hero />
      <Categories />
      <Products />
    </>
  );
}

export default Home;
