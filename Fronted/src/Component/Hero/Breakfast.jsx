import React, { useRef } from "react";
import { useSelector } from "react-redux";
import { Coffee, ChevronLeft, ChevronRight } from "lucide-react";

import { HeroProductCard } from "./HeroProductCard";

export const Breakfast = () => {
  const { products } = useSelector((state) => state.ProductReducer);

  const sliderRef = useRef(null);

  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  // FILTER BREAKFAST PRODUCTS
  const breakfast =
    products?.filter((product) => product.category === "Breakfast") || [];

  // SLIDE ONE CARD LEFT
  const slideLeft = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.firstElementChild;
    if (!card) return;

    const gap = 20;

    slider.scrollBy({
      left: -(card.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  };

  // SLIDE ONE CARD RIGHT
  const slideRight = () => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.firstElementChild;
    if (!card) return;

    const gap = 20;

    slider.scrollBy({
      left: card.getBoundingClientRect().width + gap,
      behavior: "smooth",
    });
  };

  // MOUSE DRAG START
  const handleMouseDown = (e) => {
    if (e.button !== 0) return;

    isDragging.current = true;
    startX.current = e.pageX;
    scrollStart.current = sliderRef.current.scrollLeft;
  };

  // MOUSE DRAG MOVE
  const handleMouseMove = (e) => {
    if (!isDragging.current) return;

    e.preventDefault();

    const distance = e.pageX - startX.current;

    sliderRef.current.scrollLeft = scrollStart.current - distance;
  };

  // MOUSE DRAG STOP
  const handleMouseUp = () => {
    isDragging.current = false;
  };

  return (
    <section className="w-full min-w-0 py-5">
      {/* HEADING */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-7">
        <div>
          <div className="flex items-center gap-3">
            <div className="bg-orange-100 p-3 rounded-2xl">
              <Coffee size={28} className="text-orange-500" />
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
              Delicious Breakfast
            </h2>
          </div>

          <p className="text-gray-500 mt-3">
            Start your day with a delicious breakfast! 🍳
          </p>
        </div>

        {/* ITEMS COUNT */}
        <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full font-semibold text-sm w-fit">
          {breakfast.length} Items
        </span>
      </div>

      {/* PRODUCTS SLIDER */}
      {breakfast.length > 0 ? (
        <div className="relative w-full min-w-0">
          {/* LEFT ARROW */}
          <button
            type="button"
            onClick={slideLeft}
            className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center rounded-full bg-white text-orange-600 shadow-lg border border-orange-100 hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            <ChevronLeft size={25} />
          </button>

          {/* PRODUCT CONTAINER */}
          <div
            ref={sliderRef}
            className="w-full min-w-0 flex flex-nowrap items-stretch gap-5 overflow-x-auto overflow-y-hidden pb-5 snap-x snap-mandatory cursor-grab active:cursor-grabbing select-none"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {breakfast.map((product) => (
              <div
                key={product._id}
                className="
                  shrink-0 snap-start
                  w-full
                  sm:w-[calc((100%-20px)/2)]
                  lg:w-[calc((100%-40px)/3)]
                  xl:w-[calc((100%-60px)/4)]
                "
              >
                <HeroProductCard product={product} />
              </div>
            ))}
          </div>

          {/* RIGHT ARROW */}
          <button
            type="button"
            onClick={slideRight}
            className="absolute -right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 flex items-center justify-center rounded-full bg-white text-orange-600 shadow-lg border border-orange-100 hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            <ChevronRight size={25} />
          </button>
        </div>
      ) : (
        /* EMPTY STATE */
        <div className="bg-white border border-orange-100 rounded-3xl py-14 text-center shadow-sm">
          <div className="text-6xl mb-4">🍳</div>

          <h3 className="text-xl font-bold text-gray-800">
            No Breakfast Available
          </h3>

          <p className="text-gray-500 mt-2">
            Delicious breakfast items are coming soon!
          </p>
        </div>
      )}
    </section>
  );
};
