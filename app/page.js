"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  ShoppingCart,
  Star,
  Heart,
  SlidersHorizontal,
} from "lucide-react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Fetch Products
  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.log("Error fetching products:", err));
  }, []);

  // Categories
  const categories = useMemo(() => {
    const allCategories = products
      .map((p) => p.category)
      .filter(Boolean);

    return ["All", ...new Set(allCategories)];
  }, [products]);

  // Filter Products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.title
          ?.toLowerCase()
          .includes(query.toLowerCase()) ||
        product.description
          ?.toLowerCase()
          .includes(query.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [products, query, selectedCategory]);

  return (
    <main className="min-h-screen bg-gray-100">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-16 px-6 rounded-b-[40px] shadow-xl">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-extrabold mb-4">
            Discover Amazing Products
          </h1>

          <p className="text-lg text-blue-100 max-w-2xl">
            Explore fashion, electronics, gadgets, accessories,
            furniture and more.
          </p>

          {/* SEARCH BAR */}
          <div className="mt-8 bg-white rounded-2xl p-3 flex items-center shadow-2xl max-w-3xl">
            <Search className="text-gray-400 ml-2" />

            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Search products..."
              className="w-full px-4 py-3 outline-none text-gray-700 bg-transparent"
            />

            <button className="bg-blue-600 hover:bg-blue-700 transition-all text-white px-6 py-3 rounded-xl font-semibold">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        {/* TOP BAR */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Featured Products
            </h2>

            <p className="text-gray-500 mt-1">
              {filteredProducts.length} products available
            </p>
          </div>

          {/* CATEGORY FILTERS */}
          <div className="flex flex-wrap gap-3">
            <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow hover:shadow-md transition">
              <SlidersHorizontal size={18} />
              Filters
            </button>

            {categories.map((cat, index) => (
              <button
                key={`category-${index}-${cat}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all
                ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product, index) => (
            <div
              key={`${product.title}-${index}`}
              className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

                {/* CATEGORY */}
                <span className="absolute top-4 left-4 bg-white/90 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur">
                  {product.category}
                </span>

                {/* HEART BUTTON */}
                <button className="absolute top-4 right-4 bg-white/90 p-2 rounded-full hover:bg-red-500 hover:text-white transition">
                  <Heart size={18} />
                </button>

                {/* PRODUCT INFO */}
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">
                    {product.title}
                  </h3>

                  <div className="flex items-center gap-1 mt-1">
                    <Star
                      size={16}
                      className="fill-yellow-400 text-yellow-400"
                    />

                    <span className="text-sm">4.8</span>
                  </div>
                </div>
              </div>

              {/* BODY */}
              <div className="p-5">
                <p className="text-gray-600 text-sm leading-relaxed h-12 overflow-hidden">
                  {product.description}
                </p>

                {/* PRICE + CART */}
                <div className="flex items-center justify-between mt-5">
                  <div>
                    <p className="text-2xl font-extrabold text-gray-800">
                      ${product.price}
                    </p>
                  </div>

                  <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition shadow-lg">
                    <ShoppingCart size={18} />
                    Cart
                  </button>
                </div>

                {/* DETAILS BUTTON */}
                <button className="w-full mt-4 border border-gray-200 hover:border-blue-500 hover:text-blue-600 text-gray-700 py-2 rounded-xl transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-3xl font-bold text-gray-700">
              No Products Found
            </h3>

            <p className="text-gray-500 mt-2">
              Try searching with different keywords.
            </p>
          </div>
        )}
      </section>
    </main>
  );
};