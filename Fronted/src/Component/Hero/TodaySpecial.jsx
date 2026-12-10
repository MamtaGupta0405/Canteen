import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { FaStar } from "react-icons/fa";
import { HeroProductCard } from "./HeroProductCard";

export const TodaySpecial = () => {
  const { products = [] } = useSelector((state) => state.ProductReducer);

  const [specialProducts, setSpecialProducts] = useState([]);

  useEffect(() => {
    if (!products || products.length === 0) return;

    // 1. Get Featured Products
    const featuredProducts = products.filter(
      (product) => product.isFeatured === true || product.isFeatured === "true",
    );

    // 2. If no featured products, use all products
    const availableProducts =
      featuredProducts.length > 0 ? featuredProducts : products;

    // 3. Current Timestamp
    const currentTime = Date.now();

    // 4. Get LocalStorage Data
    let savedData = null;

    try {
      savedData = JSON.parse(localStorage.getItem("todaySpecial"));
    } catch (error) {
      localStorage.removeItem("todaySpecial");
    }

    // 5. Check 24 Hours
    if (savedData && savedData.timestamp && savedData.ids) {
      const isValid = currentTime - savedData.timestamp < 24 * 60 * 60 * 1000;

      const selectedProducts = savedData.ids
        .map((id) => availableProducts.find((product) => product._id === id))
        .filter(Boolean);

      if (
        isValid &&
        selectedProducts.length === savedData.ids.length &&
        selectedProducts.length > 0
      ) {
        setSpecialProducts(selectedProducts);
        return;
      }
    }

    // 6. Random Shuffle
    const shuffledProducts = [...availableProducts];

    for (let i = shuffledProducts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [shuffledProducts[i], shuffledProducts[j]] = [
        shuffledProducts[j],
        shuffledProducts[i],
      ];
    }

    // 7. Select Random 4
    const selectedProducts = shuffledProducts.slice(0, 4);

    // 8. Save in LocalStorage
    localStorage.setItem(
      "todaySpecial",
      JSON.stringify({
        timestamp: currentTime,
        ids: selectedProducts.map((product) => product._id),
      }),
    );

    setSpecialProducts(selectedProducts);
  }, [products]);

  return (
    <section className="py-8">
      {/* Special Banner */}
      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-3xl p-7 md:p-10 mb-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-48 h-48 bg-white/10 rounded-full"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <FaStar size={22} />

            <span className="font-semibold tracking-wider uppercase text-sm">
              Special Offers
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold">
            Today's Special ✨
          </h2>

          <p className="mt-3 text-orange-50 max-w-xl">
            Discover our handpicked favorites and enjoy something delicious
            today!
          </p>
        </div>
      </div>

      {/* Products Heading */}
      <div className="flex justify-between items-center mb-7">
        <div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800">
            Special For You
          </h3>

          <p className="text-gray-500 mt-2">Our most loved food items ❤️</p>
        </div>

        <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full text-sm font-semibold">
          {specialProducts.length} Items
        </span>
      </div>

      {/* Special Products */}
      {specialProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
          {specialProducts.map((product) => (
            <div
              key={product._id}
              className="rounded-2xl transition-all duration-500 ease-in-out transform hover:-rotate-2 hover:scale-105 hover:shadow-2xl"
            >
              <HeroProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-orange-100 rounded-3xl py-14 text-center shadow-sm">
          <div className="text-6xl mb-4">⭐</div>

          <h3 className="text-xl font-bold text-gray-800">
            No Special Products
          </h3>

          <p className="text-gray-500 mt-2">Special items are coming soon!</p>
        </div>
      )}
    </section>
  );
};
