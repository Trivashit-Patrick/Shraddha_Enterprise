import { useEffect, useState } from "react";
import { Filter, X, Search, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import { apiService, BACKEND_URL } from "../lib/api";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubcategory, setSelectedSubcategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  /* ---------------- Fetch initial data ---------------- */
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          apiService.getCategories(),
          apiService.getProducts(),
        ]);
        setCategories(catRes.data);
        setProducts(prodRes.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  /* ---------------- Fetch subcategories (desktop + mobile) ---------------- */
  useEffect(() => {
    if (selectedCategory !== "all") {
      apiService
        .getSubcategories(selectedCategory)
        .then((res) => setSubcategories(res.data))
        .catch(console.error);
    } else {
      setSubcategories([]);
      setSelectedSubcategory("all");
    }
  }, [selectedCategory]);

  /* ---------------- Fetch filtered products ---------------- */
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {};
        if (selectedCategory !== "all") params.category_id = selectedCategory;
        if (selectedSubcategory !== "all")
          params.subcategory_id = selectedSubcategory;

        const res = await apiService.getProducts(params);
        setProducts(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [selectedCategory, selectedSubcategory]);

  /* ---------------- Search filter ---------------- */
  const filteredProducts = products.filter((p) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category_name?.toLowerCase().includes(q) ||
      p.subcategory_name?.toLowerCase().includes(q)
    );
  });

  const clearFilters = () => {
    setSelectedCategory("all");
    setSelectedSubcategory("all");
    setExpandedCategory(null);
    setSearchQuery("");
  };

  const hasActiveFilters =
    selectedCategory !== "all" ||
    selectedSubcategory !== "all" ||
    searchQuery;

  /* =====================================================
     MOBILE / TABLET FILTER (DROPDOWNS)
     ===================================================== */
  const MobileFilterContent = () => (
    <div className="space-y-6">
      <div>
        <label className="text-sm font-medium mb-2 block">Category</label>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger>
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {subcategories.length > 0 && (
        <div>
          <label className="text-sm font-medium mb-2 block">
            Subcategory
          </label>
          <Select
            value={selectedSubcategory}
            onValueChange={setSelectedSubcategory}
          >
            <SelectTrigger>
              <SelectValue placeholder="All Subcategories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Subcategories</SelectItem>
              {subcategories.map((sub) => (
                <SelectItem key={sub.id} value={sub.id}>
                  {sub.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {hasActiveFilters && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          <X className="w-4 h-4 mr-2" />
          Clear Filters
        </Button>
      )}
    </div>
  );

  /* =====================================================
     DESKTOP CATEGORY LIST
     ===================================================== */
  const DesktopCategoryList = () => (
    <div className="space-y-3">
      {categories.map((cat) => (
        <div key={cat.id}>
          <button
            onClick={() => {
              setExpandedCategory(
                expandedCategory === cat.id ? null : cat.id
              );
              setSelectedCategory(cat.id);
              setSelectedSubcategory("all");
            }}
            className={`w-full flex justify-between items-center text-left px-2 py-2 rounded-md transition ${
              selectedCategory === cat.id
                ? "bg-accent/10 text-accent font-medium"
                : "hover:bg-muted"
            }`}
          >
            {cat.name}
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                expandedCategory === cat.id ? "rotate-180" : ""
              }`}
            />
          </button>

          {expandedCategory === cat.id && (
            <div className="ml-4 mt-2 space-y-1">
              {subcategories.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubcategory(sub.id)}
                  className={`block w-full text-left px-2 py-1 rounded-md text-sm transition ${
                    selectedSubcategory === sub.id
                      ? "bg-muted font-medium"
                      : "hover:bg-muted/60"
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container-custom">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">
          Our Products
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* ================= DESKTOP SIDEBAR ================= */}
          <aside className="hidden lg:block w-64">
            <div className="sticky top-24 bg-card border rounded-lg p-6">
              <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Categories
              </h2>
              <DesktopCategoryList />
            </div>
          </aside>

          {/* ================= MAIN ================= */}
          <main className="flex-1">
            {/* Search + Mobile Filter */}
            <div className="flex gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Mobile / Tablet Filters */}
              <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden">
                    <Filter className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <MobileFilterContent />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-[350px] bg-muted animate-pulse rounded-lg"
                  />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const imageUrl =
                    product.images?.length > 0
                      ? `${BACKEND_URL}${product.images[0]}`
                      : "/placeholder.png";

                  return (
                    <div
                      key={product.id}
                      className="bg-card border rounded-lg overflow-hidden flex flex-col"
                    >
                      <div className="h-48 bg-muted">
                        <img
                          src={imageUrl}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="p-5 flex flex-col flex-1">
                        <p className="text-xs uppercase text-muted-foreground mb-1">
                          {product.category_name}
                          {product.subcategory_name &&
                            ` / ${product.subcategory_name}`}
                        </p>

                        <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                          {product.name}
                        </h3>

                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                          {product.description}
                        </p>

                        <div className="mt-auto flex gap-3">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            asChild
                          >
                            <Link to={`/products/${product.id}`}>
                              View
                            </Link>
                          </Button>
                          <Button size="sm" className="flex-1">
                            Query
                          </Button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-muted-foreground">No products found.</p>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
