import { motion } from "framer-motion";

const HeroDots = ({ slides, current, goTo }) => {
  return (
    <div
      role="tablist"
      aria-label="Hero Slider Navigation"
      className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2"
    >
      <div className="flex items-center gap-3 rounded-full border border-white/15 bg-black/20 px-4 py-3 backdrop-blur-xl">
        {slides.map((_, index) => {
          const active = current === index;

          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => goTo(index)}
              className="group relative flex h-5 w-10 items-center justify-center"
            >
              <motion.div
                layout
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 28,
                }}
                animate={{
                  width: active ? 38 : 10,
                }}
                className={`h-2.5 rounded-full transition-colors duration-300 ${
                  active
                    ? "bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]"
                    : "bg-white/40 group-hover:bg-white/70"
                }`}
              />

              {active && (
                <motion.div
                  layoutId="active-dot"
                  className="absolute h-5 w-10 rounded-full border border-white/40"
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 28,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HeroDots;
