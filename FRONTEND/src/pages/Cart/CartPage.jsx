import { useEffect } from "react";
import { ChevronRight, ShoppingBag } from "lucide-react";

import useCartStore from "../../store/cart.store";

import CartItem from "../../components/cart/CartItem";
import CartSummary from "../../components/cart/CartSummary";
import EmptyCart from "../../components/cart/EmptyCart";
import ProductSkeleton from "../../components/product/ProductSkeleton";

const CartPage = () => {
  const { cart, summary, loading, fetchCart } = useCartStore();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  if (loading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
          </div>

          <div className="h-96 rounded-2xl border bg-white shadow-sm" />
        </div>
      </section>
    );
  }

  if (!cart || cart.items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      {/* Breadcrumb */}

      <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">
        <span>Home</span>

        <ChevronRight size={15} />

        <span className="font-medium text-black">Shopping Cart</span>
      </div>

      {/* Header */}

      <div className="mb-8 flex flex-col gap-3 border-b pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <ShoppingBag size={30} className="text-black" />

            <h1 className="text-3xl font-bold">Shopping Cart</h1>
          </div>

          <p className="mt-2 text-gray-500">
            Review your items before proceeding to checkout.
          </p>
        </div>

        <div className="rounded-xl border bg-gray-50 px-5 py-3 text-center">
          <p className="text-sm text-gray-500">Total Items</p>

          <p className="text-2xl font-bold">
            {summary?.totalItems || cart.items.length}
          </p>
        </div>
      </div>

      {/* Content */}

      <div className="grid gap-8 lg:grid-cols-[1.8fr_0.9fr]">
        {/* Cart Items */}

        <div className="space-y-5">
          {cart.items.map((item) => (
            <CartItem key={item._id} item={item} />
          ))}
        </div>

        {/* Summary */}

        <div className="lg:sticky lg:top-24 lg:self-start">
          <CartSummary summary={summary} />
        </div>
      </div>
    </section>
  );
};

export default CartPage;
