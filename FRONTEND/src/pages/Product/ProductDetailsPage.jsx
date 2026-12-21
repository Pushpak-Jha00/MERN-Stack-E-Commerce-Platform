import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { ChevronRight, Heart, Share2, ShieldCheck, Truck } from "lucide-react";

import ProductGallery from "../../components/product/ProductGallery";
import ProductInfo from "../../components/product/ProductInfo";
import ProductSizes from "../../components/product/ProductSizes";
import ProductColors from "../../components/product/ProductColors";
import QuantitySelector from "../../components/product/QuantitySelector";
import ProductActions from "../../components/product/ProductActions";
import ProductExtraInfo from "../../components/product/ProductExtraInfo";

import ReviewForm from "../../components/review/ReviewForm";
import ReviewList from "../../components/review/ReviewList";

import ProductSkeleton from "../../components/product/ProductSkeleton";

import useProductStore from "../../store/product.store";
import useWishlistStore from "../../store/wishlist.store";

const ProductDetailsPage = () => {
  const { slug } = useParams();

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  const { selectedProduct, productLoading, fetchProduct } = useProductStore();

  const { wishlist, addProduct, removeProduct } = useWishlistStore();

  // ======================================
  // Fetch Product
  // ======================================

  useEffect(() => {
    if (slug) {
      fetchProduct(slug);
    }
  }, [slug, fetchProduct]);

  // ======================================
  // Auto Select First Available Size
  // ======================================

  useEffect(() => {
    if (!selectedProduct) return;

    if (selectedProduct.hasSizes) {
      const firstAvailable = selectedProduct.sizes.find(
        (size) => size.stock > 0,
      );

      setSelectedSize(firstAvailable?.size || "");
    } else {
      setSelectedSize("");
    }

    setQuantity(1);
  }, [selectedProduct]);

  // ======================================
  // Auto Select First Color
  // ======================================

  useEffect(() => {
    if (!selectedProduct) return;

    if (selectedProduct.colors?.length) {
      setSelectedColor(selectedProduct.colors[0].name);
    } else {
      setSelectedColor("");
    }
  }, [selectedProduct]);

  // ======================================
  // Reset Quantity
  // ======================================

  useEffect(() => {
    setQuantity(1);
  }, [selectedSize]);

  // ======================================
  // Wishlist
  // ======================================

  const isWishlisted = useMemo(() => {
    if (!selectedProduct) return false;

    return wishlist.some((item) => item.product._id === selectedProduct._id);
  }, [wishlist, selectedProduct]);

  const handleWishlist = async () => {
    if (!selectedProduct) return;

    if (isWishlisted) {
      await removeProduct(selectedProduct._id);
    } else {
      await addProduct(selectedProduct._id);
    }
  };

  // ======================================
  // Available Stock
  // ======================================

  const availableStock = selectedProduct?.hasSizes
    ? selectedProduct.sizes.find((size) => size.size === selectedSize)?.stock ||
      0
    : selectedProduct?.stock || 0;

  // ======================================
  // Loading
  // ======================================

  if (productLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10">
        <ProductSkeleton />
      </div>
    );
  }

  // ======================================
  // Not Found
  // ======================================

  if (!selectedProduct) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <h2 className="text-2xl font-semibold">Product not found</h2>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl overflow-x-hidden px-4 py-8">
      {/* ================= Breadcrumb ================= */}

      <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <span>Home</span>

        <ChevronRight size={14} />

        <span>Shop</span>

        <ChevronRight size={14} />

        <span className="truncate font-medium text-black">
          {selectedProduct.name}
        </span>
      </div>

      {/* ================= Product ================= */}

      {/* ================= Product ================= */}

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_480px]">
        {/* Left Side - Gallery */}

        <div className="min-w-0">
          <ProductGallery images={selectedProduct.images} />
        </div>

        {/* Right Side - Product Details */}

        <aside className="min-w-0 lg:sticky lg:top-20 lg:max-h-[calc(100vh-96px)] lg:overflow-y-auto lg:overscroll-contain lg:pr-2">
          <div className="space-y-5">
            <ProductInfo product={selectedProduct} />

            {/* Service */}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl border bg-green-50 p-3">
                <Truck size={22} className="shrink-0 text-green-600" />

                <div>
                  <p className="font-semibold">Free Delivery</p>
                  <p className="text-sm text-gray-500">3–5 Business Days</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border bg-blue-50 p-3">
                <ShieldCheck size={22} className="shrink-0 text-blue-600" />

                <div>
                  <p className="font-semibold">Secure Payment</p>
                  <p className="text-sm text-gray-500">100% Protected</p>
                </div>
              </div>
            </div>

            {/* Purchase Card */}

            <div className="w-full rounded-2xl border bg-white p-5 shadow-sm">
              <div className="space-y-5">
                {selectedProduct.hasSizes && (
                  <ProductSizes
                    sizes={selectedProduct.sizes}
                    selectedSize={selectedSize}
                    setSelectedSize={setSelectedSize}
                  />
                )}

                <ProductColors
                  colors={selectedProduct.colors}
                  selectedColor={selectedColor}
                  setSelectedColor={setSelectedColor}
                />

                <QuantitySelector
                  quantity={quantity}
                  setQuantity={setQuantity}
                  maxStock={availableStock}
                />

                <ProductActions
                  product={selectedProduct}
                  quantity={quantity}
                  selectedSize={selectedSize}
                  selectedColor={selectedColor}
                />

                {/* Wishlist & Share */}

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleWishlist}
                    className={`flex items-center justify-center gap-2 rounded-xl border py-3 transition ${
                      isWishlisted
                        ? "border-red-500 bg-red-50 text-red-600"
                        : "border-gray-300 hover:border-red-500 hover:text-red-600"
                    }`}
                  >
                    <Heart
                      size={18}
                      className={isWishlisted ? "fill-current" : ""}
                    />

                    {isWishlisted ? "Wishlisted" : "Wishlist"}
                  </button>

                  <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 py-3 transition hover:bg-gray-100">
                    <Share2 size={18} />
                    Share
                  </button>
                </div>
              </div>
            </div>

            <ProductExtraInfo product={selectedProduct} />
          </div>
        </aside>
      </div>

      {/* ================= Description ================= */}

      <section className="mt-14 rounded-2xl border bg-white p-6">
        <h2 className="mb-5 text-2xl font-semibold">Product Description</h2>

        <p className="leading-8 text-gray-600">{selectedProduct.description}</p>
      </section>

      {/* ================= Reviews ================= */}

      <section className="mt-12 rounded-2xl border bg-white p-6">
        <h2 className="mb-8 text-2xl font-semibold">Customer Reviews</h2>

        <ReviewList productId={selectedProduct._id} />

        <div className="mt-10 border-t pt-10">
          <ReviewForm productId={selectedProduct._id} />
        </div>
      </section>

      {/* Future Sections */}

      {/* Related Products */}

      {/* Similar Products */}

      {/* Recently Viewed */}
    </section>
  );
};

export default ProductDetailsPage;
