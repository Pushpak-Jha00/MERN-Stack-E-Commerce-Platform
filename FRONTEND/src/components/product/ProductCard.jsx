import { Heart, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import ProductCardPrice from "./ProductCardPrice";
import ProductRating from "./ProductRating";

import useWishlistStore from "../../store/wishlist.store";
import useCartStore from "../../store/cart.store";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const { wishlist, addProduct, removeProduct } = useWishlistStore();
  const { addToCart, addingToCart } = useCartStore();

  const isWishlisted = wishlist.some(
    (item) => item.product._id === product._id,
  );

  const image =
    product.images?.[0]?.url || "https://placehold.co/500x500?text=No+Image";

  const inStock = product.hasSizes
    ? product.sizes.some((size) => size.stock > 0)
    : product.stock > 0;

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isWishlisted) {
      await removeProduct(product._id);
    } else {
      await addProduct(product._id);
    }
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (product.hasSizes) {
      navigate(`/product/${product.slug}`);
      return;
    }

    await addToCart({
      product: product._id,
      quantity: 1,
    });
  };

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl">
      {/* Image */}

      <div className="relative overflow-hidden bg-gray-50">
        <Link to={`/product/${product.slug}`}>
          <div className="flex h-56 items-center justify-center p-4">
            <img
              src={image}
              alt={product.name}
              className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
            />
          </div>
        </Link>

        {/* Discount */}

        {product.discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-xs font-semibold text-white">
            {product.discount}% OFF
          </span>
        )}

        {/* Wishlist */}

        <button
          onClick={handleWishlist}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
        >
          <Heart
            size={18}
            className={
              isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
            }
          />
        </button>

        {/* Out of Stock */}

        {!inStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <span className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}

      <div className="flex flex-1 flex-col p-4">
        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-500">
          {product.brand?.name}
        </p>

        <Link to={`/product/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-[44px] text-[15px] font-semibold leading-5 text-gray-900 transition hover:text-indigo-600">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2">
          <ProductRating
            rating={product.averageRating}
            totalReviews={product.totalReviews}
          />
        </div>

        <div className="mt-3">
          <ProductCardPrice
            mrp={product.mrp}
            price={product.price}
            discount={product.discount}
          />
        </div>

        {/* Push Button to Bottom */}

        <div className="mt-auto pt-4">
          <button
            onClick={handleAddToCart}
            disabled={!inStock || addingToCart}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-black text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            <ShoppingCart size={17} />

            {addingToCart
              ? "Adding..."
              : product.hasSizes
                ? "Select Size"
                : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
