import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const ProductGallery = ({ images = [] }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  // ======================================
  // Keyboard Navigation
  // ======================================

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!images.length) return;

      if (e.key === "ArrowLeft") {
        setSelectedImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      }

      if (e.key === "ArrowRight") {
        setSelectedImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [images]);

  if (!images.length) {
    return (
      <div className="flex h-[500px] items-center justify-center rounded-3xl border border-dashed bg-gray-50 text-gray-400">
        No Image Available
      </div>
    );
  }

  const previousImage = () => {
    setSelectedImage((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setSelectedImage((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="flex flex-col gap-5 lg:flex-row">
      {/* Thumbnail */}

      <div className="order-2 flex gap-3 overflow-x-auto lg:order-1 lg:max-h-[500px] lg:flex-col">
        {images.map((image, index) => (
          <button
            key={image.public_id || index}
            onClick={() => setSelectedImage(index)}
            className={`overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
              selectedImage === index
                ? "scale-105 border-black shadow-lg"
                : "border-gray-200 hover:border-gray-400"
            }`}
          >
            <img
              src={image.url}
              alt={`Thumbnail ${index + 1}`}
              className="h-24 w-24 object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}

      <div className="relative order-1 flex h-[500px] flex-1 items-center justify-center overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm lg:order-2">
        <img
          src={images[selectedImage].url}
          alt={`Product ${selectedImage + 1}`}
          className="max-h-[430px] max-w-full object-contain transition duration-300 hover:scale-105"
        />

        {/* Counter */}

        <div className="absolute right-4 top-4 rounded-full bg-black/75 px-3 py-1 text-sm font-medium text-white">
          {selectedImage + 1} / {images.length}
        </div>

        {/* Previous */}

        {images.length > 1 && (
          <>
            <button
              onClick={previousImage}
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition hover:scale-110"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg transition hover:scale-110"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ProductGallery;
