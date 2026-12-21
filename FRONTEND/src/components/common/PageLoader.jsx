import { motion } from "framer-motion";

const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
      <div className="flex flex-col items-center">
        {/* Spinner */}

        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 1,
            ease: "linear",
          }}
          className="relative h-16 w-16"
        >
          <div className="absolute inset-0 rounded-full border-4 border-gray-200" />

          <div className="absolute inset-0 rounded-full border-4 border-black border-t-transparent" />
        </motion.div>

        {/* Text */}

        <motion.h2
          initial={{ opacity: 0.4 }}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="mt-6 text-lg font-semibold text-gray-800"
        >
          Loading...
        </motion.h2>

        <p className="mt-2 text-sm text-gray-500">
          Please wait while we prepare everything.
        </p>
      </div>
    </div>
  );
};

export default PageLoader;
