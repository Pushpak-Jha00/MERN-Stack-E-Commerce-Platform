// ======================================
// Get Offer Redirect Link
// ======================================

const getOfferLink = (offer) => {
  if (!offer) return "/shop";

  switch (offer.offerType) {
    // ======================================
    // Store Offer
    // ======================================

    case "STORE":
      return "/shop";

    // ======================================
    // Product Offer
    // ======================================

    case "PRODUCT":
      return offer.product?._id ? `/product/${offer.product._id}` : "/shop";

    // ======================================
    // Category Offer
    // ======================================

    case "CATEGORY":
      return offer.category?._id
        ? `/shop?category=${offer.category._id}`
        : "/shop";

    // ======================================
    // Brand Offer
    // ======================================

    case "BRAND":
      return offer.brand?._id ? `/shop?brand=${offer.brand._id}` : "/shop";

    default:
      return "/shop";
  }
};

export default getOfferLink;
