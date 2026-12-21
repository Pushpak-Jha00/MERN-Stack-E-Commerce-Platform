import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CategoryCard = ({ category }) => {
  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      transition={{
        duration: 0.3,
      }}
      className="group"
    >
      <Link
        to={`/shop?category=${category.slug}`}
        className="relative block overflow-hidden rounded-3xl shadow-xl"
      >
        {/* Image */}

        <img
          src={category.image.url}
          alt={category.name}
          className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

        {/* Content */}

        <div className="absolute inset-x-0 bottom-0 p-6">
          <motion.div
            initial={{
              y: 20,
              opacity: 0.9,
            }}
            whileHover={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              duration: 0.3,
            }}
          >
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
              Fashion Collection
            </p>

            <h3 className="text-3xl font-bold text-white">{category.name}</h3>

            <div className="mt-5 flex items-center gap-2 font-medium text-white transition-all duration-300 group-hover:gap-4">
              <span>Shop Collection</span>

              <ArrowRight size={18} />
            </div>
          </motion.div>
        </div>

        {/* Hover Glow */}

        <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
          <div className="absolute inset-0 rounded-3xl ring-2 ring-white/20" />
        </div>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
