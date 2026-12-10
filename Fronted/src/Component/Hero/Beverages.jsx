
import React, { useRef } from "react";
import { useSelector } from "react-redux";
import {
    Coffee,
    ChevronLeft,
    ChevronRight
} from "lucide-react";

import { HeroProductCard } from "./HeroProductCard";

export const Beverages = () => {

    const { products } = useSelector(
        (state) => state.ProductReducer
    );

    const sliderRef = useRef(null);

    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollStart = useRef(0);

    // Filter Beverages Products
    const beverages = products?.filter(
        (product) => product.category === "Beverages"
    ) || [];

    // Left Slide
    const slideLeft = () => {
        sliderRef.current?.scrollBy({
            left: -350,
            behavior: "smooth"
        });
    };

    // Right Slide
    const slideRight = () => {
        sliderRef.current?.scrollBy({
            left: 350,
            behavior: "smooth"
        });
    };

    // Mouse Drag Start
    const handleMouseDown = (e) => {

        if (e.button !== 0) return;

        isDragging.current = true;

        startX.current = e.pageX;

        scrollStart.current =
            sliderRef.current.scrollLeft;
    };

    // Mouse Drag Move
    const handleMouseMove = (e) => {

        if (!isDragging.current) return;

        e.preventDefault();

        const distance =
            e.pageX - startX.current;

        sliderRef.current.scrollLeft =
            scrollStart.current - distance;
    };

    // Mouse Drag Stop
    const handleMouseUp = () => {
        isDragging.current = false;
    };

    return (

        <section className="py-8">

            {/* Heading */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-7">

                <div>

                    <div className="flex items-center gap-3">

                        <div className="bg-orange-100 p-3 rounded-2xl">

                            <Coffee
                                size={28}
                                className="text-orange-500"
                            />

                        </div>

                        <h2 className="text-2xl md:text-3xl font-extrabold text-gray-800">
                            Refreshing Beverages
                        </h2>

                    </div>

                    <p className="text-gray-500 mt-3">
                        Sip, refresh and enjoy your favorite drinks! 🥤
                    </p>

                </div>

                {/* Items Count */}
                <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full font-semibold text-sm">
                    {beverages.length} Items
                </span>

            </div>

            {/* Products Slider */}
            {beverages.length > 0 ? (

                <div className="flex items-center gap-3 w-full">

                    {/* Left Arrow */}
                    <button
                        type="button"
                        onClick={slideLeft}
                        className="shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-white text-orange-600 shadow-md hover:bg-orange-500 hover:text-white transition-all duration-300"
                    >
                        <ChevronLeft size={27} />
                    </button>

                    {/* Product Slider */}
                    <div
                        ref={sliderRef}
                        className="flex-1 min-w-0 flex flex-nowrap items-stretch gap-7 overflow-x-auto overflow-y-hidden pb-5 cursor-grab active:cursor-grabbing select-none"
                        style={{
                            scrollbarWidth: "none",
                            msOverflowStyle: "none"
                        }}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseUp}
                    >

                        {beverages.map((product) => (

                            <div
                                key={product._id}
                                className="flex-shrink-0 w-[85%] sm:w-[47%] lg:w-[31%] xl:w-[23%]"
                            >

                                <HeroProductCard
                                    product={product}
                                />

                            </div>

                        ))}

                    </div>

                    {/* Right Arrow */}
                    <button
                        type="button"
                        onClick={slideRight}
                        className="shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-white text-orange-600 shadow-md hover:bg-orange-500 hover:text-white transition-all duration-300"
                    >
                        <ChevronRight size={27} />
                    </button>

                </div>

            ) : (

                /* Empty State */
                <div className="bg-white border border-orange-100 rounded-3xl py-14 text-center shadow-sm">

                    <div className="text-6xl mb-4">
                        🥤
                    </div>

                    <h3 className="text-xl font-bold text-gray-800">
                        No Beverages Available
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Delicious drinks are coming soon!
                    </p>

                </div>

            )}

        </section>

    );
};
