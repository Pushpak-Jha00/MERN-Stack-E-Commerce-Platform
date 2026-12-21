import { Link } from "react-router-dom";
import { MapPin, Plus } from "lucide-react";
import { motion } from "framer-motion";

const EmptyAddress = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex min-h-[380px] flex-col items-center justify-center rounded-3xl border border-dashed border-gray-300 bg-gradient-to-br from-gray-50 via-white to-gray-100 px-6 text-center"
    >
      {/* Icon */}

      <div className="mb-6 rounded-full bg-black p-5 text-white shadow-lg">
        <MapPin size={40} />
      </div>

      {/* Heading */}

      <h2 className="text-3xl font-bold text-gray-900">No Saved Address</h2>

      {/* Description */}

      <p className="mt-4 max-w-md text-base leading-7 text-gray-500">
        You haven't added any delivery address yet. Add your first address to
        enjoy faster and hassle-free checkout.
      </p>

      {/* Button */}

      <Link
        to="/profile/addresses"
        className="mt-8 inline-flex items-center gap-3 rounded-xl bg-black px-7 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-gray-900 hover:shadow-2xl"
      >
        <Plus size={20} />
        Add New Address
      </Link>
    </motion.div>
  );
};

export default EmptyAddress;
