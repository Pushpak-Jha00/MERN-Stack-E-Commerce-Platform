import Hero from "../../components/home/Hero";
import CategoryGrid from "../../components/home/CategoryGrid";
import FeaturedProducts from "../../components/home/FeaturedProducts";
import BestSellers from "../../components/home/BestSellers";
import TopRatedProducts from "../../components/home/TopRatedProducts";

import OfferSection from "../../components/offer/OfferSection";

const HomePage = () => {
  return (
    <>
      <Hero />
      <OfferSection />

      <CategoryGrid />

      <FeaturedProducts />

      <BestSellers />

      <TopRatedProducts />
    </>
  );
};

export default HomePage;
