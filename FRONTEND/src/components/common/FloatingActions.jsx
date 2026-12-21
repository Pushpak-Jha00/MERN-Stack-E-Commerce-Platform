import { useEffect, useState } from "react";
import { ChevronUp, RotateCw } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const SHOW_AFTER = 350;

const FloatingActions = () => {
  const [visible, setVisible] = useState(false);

  // ======================================
  // Toggle Visibility
  // ======================================

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > SHOW_AFTER);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ======================================
  // Scroll To Top
  // ======================================

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ======================================
  // Refresh Page
  // ======================================

  const refreshPage = () => {
    window.location.reload();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{
            opacity: 0,
            x: 30,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          exit={{
            opacity: 0,
            x: 30,
          }}
          transition={{
            duration: 0.25,
          }}
          className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
        >
          {/* Refresh */}

          <button
            onClick={refreshPage}
            title="Refresh Page"
            aria-label="Refresh Page"
            className="
              group
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              bg-white
              text-indigo-600
              shadow-xl
              ring-1
              ring-gray-200
              transition-all
              duration-300
              hover:-translate-y-1
              hover:bg-indigo-600
              hover:text-white
              hover:shadow-2xl
              active:scale-95
            "
          >
            <RotateCw
              size={22}
              className="transition-transform duration-500 group-hover:rotate-180"
            />
          </button>

          {/* Scroll To Top */}

          <button
            onClick={scrollToTop}
            title="Back to Top"
            aria-label="Back to Top"
            className="
              group
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-full
              bg-gradient-to-r
              from-indigo-600
              to-violet-600
              text-white
              shadow-xl
              shadow-indigo-500/30
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-2xl
              active:scale-95
            "
          >
            <ChevronUp
              size={24}
              className="transition-transform duration-300 group-hover:-translate-y-1"
            />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingActions;
