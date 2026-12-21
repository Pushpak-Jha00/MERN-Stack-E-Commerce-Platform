import { useEffect } from "react";
import { X, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import AddressForm from "./AddressForm";

const AddressModal = ({ open, onClose, address = null }) => {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "auto";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 30,
              scale: 0.96,
            }}
            transition={{
              duration: 0.25,
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            {/* Header */}

            <div className="flex items-center justify-between border-b border-gray-100 bg-gradient-to-r from-black to-gray-900 px-8 py-6">
              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-white/10 p-3 text-white">
                  <MapPin size={24} />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {address ? "Edit Address" : "Add New Address"}
                  </h2>

                  <p className="mt-1 text-sm text-gray-300">
                    Save your delivery address for faster checkout.
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="rounded-xl bg-white/10 p-3 text-white transition hover:bg-white hover:text-black"
              >
                <X size={22} />
              </button>
            </div>

            {/* Body */}

            <div className="overflow-y-auto p-8">
              <AddressForm address={address} onSuccess={onClose} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddressModal;
