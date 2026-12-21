import { useCallback, useEffect, useState } from "react";

import HeroSlide from "./HeroSlide";
import HeroControls from "./HeroControls";
import HeroDots from "./HeroDots";

import useBannerStore from "../../store/banner.store";

const AUTO_SLIDE_INTERVAL = 6000;

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const { banners, loading, fetchBanners } = useBannerStore();

  // Load banners
  useEffect(() => {
    fetchBanners();
  }, []);

  // Reset current if banners change
  useEffect(() => {
    if (current >= banners.length && banners.length > 0) {
      setCurrent(0);
    }
  }, [banners.length, current]);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  }, [banners.length]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  }, [banners.length]);

  // Auto Slide
  useEffect(() => {
    if (banners.length <= 1) return;

    const interval = setInterval(() => {
      nextSlide();
    }, AUTO_SLIDE_INTERVAL);

    return () => clearInterval(interval);
  }, [nextSlide, current, banners.length]);

  if (loading) {
    return (
      <section className="relative h-[700px] animate-pulse overflow-hidden rounded-b-3xl bg-gray-200">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-300 via-gray-200 to-gray-300" />
      </section>
    );
  }

  if (!banners.length) return null;

  return (
    <section
      className="relative h-[700px] overflow-hidden"
      aria-label="Hero Banner"
    >
      <HeroSlide key={banners[current]._id} slide={banners[current]} />

      {banners.length > 1 && (
        <>
          <HeroControls prev={prevSlide} next={nextSlide} />

          <HeroDots slides={banners} current={current} goTo={setCurrent} />
        </>
      )}
    </section>
  );
};

export default Hero;
