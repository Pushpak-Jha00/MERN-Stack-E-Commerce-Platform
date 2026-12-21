import { useEffect } from "react";
import { Heart } from "lucide-react";

import useWishlistStore from "../../store/wishlist.store";

import WishlistItem from "../../components/wishlist/WishlistItem.jsx";

const WishlistPage = () => {
  const { wishlist, loading, fetchWishlist, clearAll } = useWishlistStore();

  useEffect(() => {
    fetchWishlist();
  }, []);

  if (loading) {
    return <div className="py-20 text-center">Loading wishlist...</div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Heart className="text-red-500" size={30} />

          <div>
            <h1 className="text-3xl font-bold">My Wishlist</h1>

            <p className="text-gray-500">
              {wishlist.length} Item
              {wishlist.length !== 1 && "s"}
            </p>
          </div>
        </div>

        {wishlist.length > 0 && (
          <button
            onClick={clearAll}
            className="rounded-lg border border-red-500 px-5 py-2 text-red-500 transition hover:bg-red-500 hover:text-white"
          >
            Clear Wishlist
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="rounded-xl border border-dashed py-20 text-center">
          <Heart size={60} className="mx-auto mb-4 text-gray-300" />

          <h2 className="text-2xl font-semibold">Your wishlist is empty</h2>

          <p className="mt-2 text-gray-500">
            Save products you love and buy them later.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlist.map((item) =>
            item.product ? (
              <WishlistItem key={item.product._id} item={item} />
            ) : null,
          )}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;
