import { BadgeCheck, Package, Star, Tag } from "lucide-react";

import ProductPrice from "./ProductPrice";
import ProductRating from "./ProductRating";

const ProductInfo = ({ product }) => {
  const inStock = product.hasSizes
    ? product.sizes.some((size) => size.stock > 0)
    : product.stock > 0;

  return (
    <section className="space-y-8">
      {/* Brand */}

      <div className="flex items-center gap-2">
        <BadgeCheck size={18} className="text-indigo-600" />

        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
          {product.brand?.name}
        </span>
      </div>

      {/* Product Name */}

      <h1 className="text-3xl font-bold leading-tight text-gray-900 lg:text-4xl">
        {product.name}
      </h1>

      {/* Rating */}

      <div className="flex flex-wrap items-center gap-4">
        <ProductRating
          rating={product.averageRating}
          totalReviews={product.totalReviews}
        />

        {product.averageRating > 0 && (
          <span className="flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1 text-sm font-semibold text-yellow-700">
            <Star size={14} className="fill-yellow-500 text-yellow-500" />
            {product.averageRating.toFixed(1)}
          </span>
        )}
      </div>

      {/* Price */}

      <ProductPrice
        mrp={product.mrp}
        price={product.price}
        discount={product.discount}
      />

      {/* Quick Information */}

      <div className="grid gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 md:grid-cols-2">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white p-3 shadow-sm">
            <Tag size={18} className="text-indigo-600" />
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Category
            </p>

            <p className="font-semibold text-gray-900">
              {product.category?.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white p-3 shadow-sm">
            <Package
              size={18}
              className={inStock ? "text-green-600" : "text-red-600"}
            />
          </div>

          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Availability
            </p>

            <p
              className={`font-semibold ${
                inStock ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.hasSizes
                ? "Choose Your Size"
                : inStock
                  ? "In Stock"
                  : "Out of Stock"}
            </p>
          </div>
        </div>
      </div>

      {/* Description */}

      <div>
        <h2 className="mb-3 text-lg font-semibold text-gray-900">
          Description
        </h2>

        <p className="leading-8 text-gray-600">{product.description}</p>
      </div>

      {/* Highlights */}

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          Product Highlights
        </h3>

        <div className="grid gap-3 sm:grid-cols-2">
          {[
            "Premium quality material",
            "Soft & comfortable fit",
            "Durable stitching",
            "Easy care & machine washable",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100">
                <BadgeCheck size={14} className="text-green-600" />
              </div>

              <span className="text-sm text-gray-700">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductInfo;
