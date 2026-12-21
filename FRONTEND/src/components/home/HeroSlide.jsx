import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

const useIsMobile = (breakpoint = 768) => {
  const [mobile, setMobile] = useState(window.innerWidth < breakpoint);

  useEffect(() => {
    const resize = () => {
      setMobile(window.innerWidth < breakpoint);
    };

    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, [breakpoint]);

  return mobile;
};

const HeroSlide = ({ slide }) => {
  const isMobile = useIsMobile();

  const image =
    isMobile && slide.mobileImage?.url
      ? slide.mobileImage.url
      : slide.image?.url;

  return (
    <section className="relative h-[650px] overflow-hidden lg:h-[780px]">
      {/* Background */}
      <motion.img
        key={image}
        src={image}
        alt={slide.title}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 10,
          ease: "easeOut",
        }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative mx-auto flex h-full max-w-7xl items-center px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="max-w-2xl rounded-3xl border border-white/15 bg-white/5 p-8 text-white backdrop-blur-xl lg:p-12"
        >
          {/* Badge */}

          {slide.subtitle && (
            <motion.div
              initial={{
                opacity: 0,
                x: -20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.2,
              }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em]"
            >
              <ShoppingBag size={14} />

              {slide.subtitle}
            </motion.div>
          )}

          {/* Title */}

          <motion.h1
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.3,
            }}
            className="mt-6 text-5xl font-black leading-none tracking-tight lg:text-7xl"
          >
            {slide.title}
          </motion.h1>

          {/* Description */}

          {slide.description && (
            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.45,
              }}
              className="mt-8 max-w-xl text-lg leading-8 text-gray-200"
            >
              {slide.description}
            </motion.p>
          )}

          {/* Buttons */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.6,
            }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              to={slide.redirectUrl || "/shop"}
              className="group inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-semibold text-black transition hover:-translate-y-1 hover:shadow-2xl"
            >
              {slide.buttonText || "Shop Now"}

              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/shop"
              className="rounded-xl border border-white/20 bg-white/10 px-7 py-4 font-semibold backdrop-blur hover:bg-white/20"
            >
              Explore Collection
            </Link>
          </motion.div>

          {/* Stats */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.9,
            }}
            className="mt-12 flex flex-wrap gap-8"
          >
            <div>
              <div className="flex items-center gap-2">
                <Star size={18} fill="currentColor" />

                <span className="text-lg font-bold">4.9</span>
              </div>

              <p className="mt-1 text-sm text-gray-300">Customer Rating</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">50K+</h3>

              <p className="text-sm text-gray-300">Happy Customers</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">300+</h3>

              <p className="text-sm text-gray-300">Premium Brands</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Fade */}

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
};

export default HeroSlide;
