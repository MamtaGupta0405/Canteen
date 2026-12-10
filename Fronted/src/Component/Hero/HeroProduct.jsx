import React, { useEffect } from "react";

import { Breakfast } from "./Breakfast";
import { Beverages } from "./Beverages";
import { Desserts } from "./Desserts";
import { FastFood } from "./FastFood";
import { Meals } from "./Meals";
import { Snacks } from "./Snacks";
import { TodaySpecial } from "./TodaySpecial";
import { getCartThunk } from "../../Store/AddToCard/CartApi";
import { Utensils, Coffee, Heart, Clock } from "lucide-react";
import { useDispatch } from "react-redux";

export const HeroProduct = () => {
  const dispatch=useDispatch()
   useEffect(() => {
    dispatch(getCartThunk());
  }, [dispatch]);
  return (
    <div className="bg-orange-50/40 min-h-screen">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-orange-500 via-orange-400 to-amber-400 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="max-w-xl">
            <span className="bg-white/20 px-4 py-2 rounded-full text-sm font-semibold">
              🍔 Welcome to CampusBite
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold mt-6 leading-tight">
              Delicious Food,
              <span className="block text-yellow-100">Happy Moments!</span>
            </h1>

            <p className="mt-5 text-orange-50 text-lg">
              Your campus cravings, delivered with love. Explore tasty meals,
              snacks and refreshing drinks.
            </p>

            <a
              href="#today-special"
              className="inline-block mt-8 bg-white text-orange-600 font-bold px-8 py-3 rounded-full shadow-lg hover:bg-orange-100 hover:scale-105 transition"
            >
              Explore Food →
            </a>
          </div>

          <div className="text-[130px] md:text-[190px] drop-shadow-xl">🍕</div>
        </div>

        <div className="absolute -bottom-16 -right-10 w-64 h-64 bg-white/10 rounded-full"></div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl shadow-sm flex items-center gap-3">
            <Utensils className="text-orange-500" size={28} />
            <div>
              <h3 className="font-bold text-gray-800">Fresh Food</h3>
              <p className="text-xs text-gray-500">Made with love</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm flex items-center gap-3">
            <Clock className="text-orange-500" size={28} />
            <div>
              <h3 className="font-bold text-gray-800">Quick Service</h3>
              <p className="text-xs text-gray-500">Save your time</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm flex items-center gap-3">
            <Coffee className="text-orange-500" size={28} />
            <div>
              <h3 className="font-bold text-gray-800">Tasty Drinks</h3>
              <p className="text-xs text-gray-500">Refresh yourself</p>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm flex items-center gap-3">
            <Heart className="text-orange-500" size={28} />
            <div>
              <h3 className="font-bold text-gray-800">Made for You</h3>
              <p className="text-xs text-gray-500">Every bite matters</p>
            </div>
          </div>
        </div>
      </section>

      {/* Food Categories */}
      <main className="max-w-7xl mx-auto px-5 md:px-6 py-8 space-y-14">
        <section id="today-special">
          <TodaySpecial />
        </section>

        <section>
          <Breakfast />
        </section>

        <section>
          <Meals />
        </section>

        <section>
          <Snacks />
        </section>

        <section>
          <Beverages />
        </section>

        <section>
          <Desserts />
        </section>

        <section>
          <FastFood />
        </section>
      </main>

      {/* Bottom Banner */}
      <section className="mx-5 md:mx-auto max-w-7xl mb-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-3xl p-8 md:p-12 text-center text-white shadow-lg">
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Hungry? Let's Fix That! 😋
        </h2>

        <p className="mt-3 text-orange-50">
          Good food, good mood, only at CampusBite.
        </p>
      </section>
    </div>
  );
};
