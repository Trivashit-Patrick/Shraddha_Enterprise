import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageSquare, Eye } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import QueryModal from "./QueryModal";
import { BACKEND_URL } from "../../lib/api";

const ProductCard = ({ product }) => {
  const [queryModalOpen, setQueryModalOpen] = useState(false);

  const getImageUrl = (imagePath) => {
    if (!imagePath) {
      return "https://via.placeholder.com/400x300?text=No+Image";
    }
    if (imagePath.startsWith("http")) {
      return imagePath;
    }
    return `${BACKEND_URL}${imagePath}`;
  };

  // ✅ Truncate description to 30 characters
  const truncateDescription = (text, limit = 50) => {
    if (!text) return "";
    return text.length > limit ? text.slice(0, limit) + "..." : text;
  };

  return (
    <>
      <div className="bg-card border border-border rounded-lg overflow-hidden flex flex-col h-full">
        {/* Image */}
        <div className="relative h-48 bg-muted overflow-hidden">
          <img
            src={getImageUrl(product.images?.[0])}
            alt={product.name}
            className="w-full h-full object-cover"
          />

          {product.is_featured && (
            <Badge className="absolute top-3 left-3 bg-accent text-white">
              Featured
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">
            {product.category_name}
            {product.subcategory_name && ` / ${product.subcategory_name}`}
          </p>

          <h3 className="font-semibold text-lg mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* ✅ 30-char description */}
          <p className="text-sm text-muted-foreground mb-4">
            {truncateDescription(product.description)}
          </p>

          {/* Actions */}
          <div className="mt-auto flex gap-3">
            <Button variant="outline" size="sm" className="flex-1" asChild>
              <Link to={`/products/${product.id}`}>
                <Eye className="w-4 h-4 mr-2" />
                View
              </Link>
            </Button>

            <Button
              size="sm"
              className="flex-1 bg-accent text-white hover:bg-accent/90"
              onClick={() => setQueryModalOpen(true)}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              Query
            </Button>
          </div>
        </div>
      </div>

      {/* Query Modal */}
      <QueryModal
        open={queryModalOpen}
        onOpenChange={setQueryModalOpen}
        product={product}
      />
    </>
  );
};

export default ProductCard;
