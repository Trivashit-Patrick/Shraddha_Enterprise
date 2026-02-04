import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../ui/button";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const FeaturedCarousel = ({ products = [] }) => {
  const [index, setIndex] = useState(0);
  const total = products.length;

  useEffect(() => {
    if (total <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5000);

    return () => clearInterval(timer);
  }, [total]);

  if (!total) return null;

  const next = () => setIndex((prev) => (prev + 1) % total);
  const prev = () => setIndex((prev) => (prev - 1 + total) % total);

  // ✅ Truncate description to 30 characters
  const truncateDescription = (text, limit = 100) => {
    if (!text) return "";
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  };

  return (
    <section className="relative w-full overflow-hidden bg-primary text-primary-foreground">
      {/* Slides */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {products.map((product) => {
          const image =
            product.images?.[0]?.startsWith("http")
              ? product.images[0]
              : `${BACKEND_URL}${product.images?.[0] || ""}`;

          return (
            <div
              key={product.id}
              className="min-w-full h-[52vh] sm:h-[56vh] md:h-[60vh] lg:h-[78vh] relative"
            >
              {/* Background */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${image})` }}
              />
              <div className="absolute inset-0 bg-black/55" />

              {/* Content */}
              <div className="relative container-custom h-full flex items-center">
                <div className="max-w-2xl">
                  <p className="text-accent uppercase tracking-widest text-xs mb-3">
                    Featured Product
                  </p>

                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-5">
                    {product.name}
                  </h2>

                  {/* ✅ Truncated + hidden on mobile & tablet */}
                  <p className="hidden lg:block text-primary-foreground/80 text-lg mb-8">
                    {truncateDescription(product.description)}
                  </p>

                  <div className="flex gap-4">
                    <Link to={`/products/${product.id}`}>
                      <Button className="bg-accent text-white hover:bg-accent/90">
                        View Product
                      </Button>
                    </Link>

                    <Link to="/products">
                      <Button
                        variant="outline"
                        className="border-white/30 text-white hover:bg-white/10"
                      >
                        All Products
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation arrows */}
      {total > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 p-2 rounded-full"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 p-2 rounded-full"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </>
      )}

      {/* Dots */}
      {total > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {products.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full ${
                i === index ? "bg-accent" : "bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedCarousel;
