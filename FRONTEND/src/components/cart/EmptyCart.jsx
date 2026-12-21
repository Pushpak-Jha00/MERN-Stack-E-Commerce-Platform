import { ShoppingCart, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const EmptyCart = () => {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-lg text-center">
        {/* Icon */}

        <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gray-100">
          <ShoppingCart size={54} className="text-gray-500" />
        </div>

        {/* Heading */}

        <h1 className="mt-8 text-4xl font-bold text-gray-900">
          Your Cart is Empty
        </h1>

        <p className="mt-4 leading-7 text-gray-500">
          Looks like you haven't added anything to your shopping cart yet.
          Explore our latest collection and discover products you'll love.
        </p>

        {/* Features */}

        <div className="mt-8 grid gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-5 text-left">
          <div className="flex items-center gap-3">
            <Sparkles size={18} className="text-indigo-600" />
            <span className="text-sm text-gray-700">
              Discover the latest fashion trends
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Sparkles size={18} className="text-indigo-600" />
            <span className="text-sm text-gray-700">
              Exclusive deals and seasonal discounts
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Sparkles size={18} className="text-indigo-600" />
            <span className="text-sm text-gray-700">
              Fast delivery and easy returns
            </span>
          </div>
        </div>

        {/* CTA */}

        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-black px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-gray-900 hover:shadow-lg"
        >
          Continue Shopping
          <ArrowRight
            size={18}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>

        {/* Small Text */}

        <p className="mt-5 text-sm text-gray-400">
          Start adding products to see them here.
        </p>
      </div>
    </section>
  );
};

export default EmptyCart;
