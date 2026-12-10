import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ShoppingCart, Zap, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

import { addToCartThunk } from "../../Store/AddToCard/CartApi";

export const HeroProductCard = ({ product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showDetails, setShowDetails] = useState(false);

  const { cart } = useSelector((state) => state.CardReducer);
  // console.log(cart);
  


  // Check Product Already Exists In Cart
  const isAlreadyAdded = cart?.some((item) => {
    const cartProductId = item.productId?._id || item.productId;

    return cartProductId?.toString() === product._id?.toString();
  });

  // Add To Cart
  const handleAddToCart = async () => {
    try {
      await dispatch(addToCartThunk(product._id)).unwrap();

      toast.success("Product added to cart successfully!");
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Failed to add product to cart!"
      );

      console.log("Add to cart error:", error);
    }
  };

  // Buy Now
  const handleBuyNow = () => {
    navigate(`/product/${product._id}`);
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-md border border-orange-100 hover:shadow-xl transition-all duration-300">

      {/* Product Image */}
      <div
        onClick={() => setShowDetails(!showDetails)}
        className="relative overflow-hidden bg-orange-50 cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.productName}
          className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {product.isFeatured && (
          <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full">
            ⭐ Special
          </span>
        )}

        {!showDetails && (
          <span className="absolute bottom-3 right-3 bg-white text-orange-600 text-xs font-bold px-3 py-2 rounded-full shadow">
            View Details
          </span>
        )}
      </div>

      {/* Product Name & Price */}
      <div className="p-5">
        <h3 className="text-lg font-extrabold text-gray-800 truncate">
          {product.productName}
        </h3>

        <div className="flex items-center gap-3 mt-3">
          <span className="text-2xl font-extrabold text-orange-600">
            ₹{product.price}
          </span>

          {product.discountPrice && (
            <span className="text-sm text-gray-400 line-through">
              ₹{product.discountPrice}
            </span>
          )}
        </div>

        {/* Full Details */}
        {showDetails && (
          <div className="mt-4 border-t border-orange-100 pt-4">
            <p className="text-sm text-gray-500 leading-relaxed">
              {product.description}
            </p>

            <p className="text-sm text-gray-600 mt-3">
              <span className="font-bold">Category:</span> {product.category}
            </p>

            <p className="text-sm text-gray-600 mt-2">
              <span className="font-bold">Available Stock:</span>{" "}
              {product.stock}
            </p>

            {/* Buttons */}
            <div className="flex gap-3 mt-5">

              {/* Add To Cart */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0 || isAlreadyAdded}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition disabled:opacity-50 disabled:cursor-not-allowed ${
                  isAlreadyAdded
                    ? "bg-green-100 text-green-700"
                    : "bg-orange-100 text-orange-600 hover:bg-orange-200"
                }`}
              >
                <ShoppingCart size={18} />

                {isAlreadyAdded ? "Already Added" : "Add Cart"}
              </button>

              {/* Buy Now */}
              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition disabled:opacity-50"
              >
                <Zap size={18} />
                Buy Now
              </button>
            </div>

            <button
              onClick={() => setShowDetails(false)}
              className="flex items-center justify-center gap-2 w-full mt-4 text-orange-600 font-semibold text-sm hover:text-orange-700"
            >
              <ArrowLeft size={16} />
              Hide Details
            </button>
          </div>
        )}
      </div>
    </div>
  );
};