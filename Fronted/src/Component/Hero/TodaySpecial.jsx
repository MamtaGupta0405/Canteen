import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { FaStar } from "react-icons/fa";
import { HeroProductCard } from "./HeroProductCard";

const ITEM_COUNT = 10;
const ONE_DAY = 24 * 60 * 60 * 1000;
const STORAGE_KEY = "todaySpecial";

const shuffle = (list) => {
  const result = [...list];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
};

const isFeatured = (product) =>
  product.isFeatured === true || product.isFeatured === "true";

export const TodaySpecial = () => {
  const { products = [] } = useSelector((state) => state.ProductReducer);

  const [specialProducts, setSpecialProducts] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const sliderRef = useRef(null);
  const trackRef = useRef(null);
  const groupRef = useRef(null);

  const isHovering = useRef(false);
  const isPressed = useRef(false);
  const isDragging = useRef(false);
  const didDrag = useRef(false);
  const startX = useRef(0);
  const startOffset = useRef(0);
  const offsetRef = useRef(0);

  // APPLY SLIDER POSITION
  const applyOffset = (value) => {
    const group = groupRef.current;
    const track = trackRef.current;

    if (!group || !track) return;

    const groupWidth = group.offsetWidth;

    if (!groupWidth) return;

    const newOffset = ((value % groupWidth) + groupWidth) % groupWidth;

    offsetRef.current = newOffset;

    track.style.transform = `translate3d(${-newOffset}px, 0, 0)`;
  };

  // GET SPECIAL PRODUCTS (10 items, har 24 ghante me naye)
  useEffect(() => {
    if (!products || products.length === 0) return;

    const currentTime = Date.now();
    const total = Math.min(ITEM_COUNT, products.length);

    let savedData = null;

    try {
      savedData = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      localStorage.removeItem(STORAGE_KEY);
    }

    let selectedProducts = [];
    let timestamp = currentTime;

    // 24 ghante ke andar ho to wahi items dikhao
    if (savedData?.ids && currentTime - savedData.timestamp < ONE_DAY) {
      const restored = savedData.ids
        .map((id) => products.find((product) => product._id === id))
        .filter(Boolean);

      if (restored.length === total) {
        selectedProducts = restored;
        timestamp = savedData.timestamp;
      }
    }

    // Warna naye random items chuno
    if (selectedProducts.length === 0) {
      const featured = shuffle(products.filter(isFeatured));
      const others = shuffle(products.filter((p) => !isFeatured(p)));

      selectedProducts = [...featured, ...others].slice(0, total);

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          timestamp,
          ids: selectedProducts.map((product) => product._id),
        }),
      );
    }

    setSpecialProducts(selectedProducts);

    // Page khula rahe to bhi 24 ghante poore hote hi refresh ho
    const timer = setTimeout(
      () => setRefreshKey((key) => key + 1),
      timestamp + ONE_DAY - currentTime + 1000,
    );

    return () => clearTimeout(timer);
  }, [products, refreshKey]);

  // RESET SLIDER
  useEffect(() => {
    if (!specialProducts.length) return;

    offsetRef.current = 0;

    const frame = requestAnimationFrame(() => {
      applyOffset(0);
    });

    return () => cancelAnimationFrame(frame);
  }, [specialProducts]);

  // SMOOTH CONTINUOUS AUTO SLIDE
  useEffect(() => {
    if (!specialProducts.length) return;

    let animationId;
    let previousTime = 0;

    const speed = 80; // Pixels per second

    const animate = (time) => {
      if (!previousTime) previousTime = time;

      const delta = Math.min(time - previousTime, 40);

      previousTime = time;

      // hover ya press par slider ruk jayega
      if (!isHovering.current && !isPressed.current) {
        const group = groupRef.current;

        if (group && group.offsetWidth > 0) {
          const movement = (speed * delta) / 1000;

          applyOffset(offsetRef.current + movement);
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [specialProducts]);

  // MOUSE HOVER
  const handlePointerEnter = (e) => {
    if (e.pointerType === "mouse") isHovering.current = true;
  };

  const handlePointerLeave = (e) => {
    if (e.pointerType === "mouse") isHovering.current = false;
    if (!isDragging.current) isPressed.current = false;
  };

  // MOUSE / TOUCH DRAG START
  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) {
      return;
    }

    isPressed.current = true;
    isDragging.current = false;
    didDrag.current = false;

    startX.current = e.clientX;
    startOffset.current = offsetRef.current;
  };

  // DRAG MOVE
  const handlePointerMove = (e) => {
    if (!isPressed.current) return;

    const distance = e.clientX - startX.current;

    if (!isDragging.current) {
      // 6px se kam movement = click, drag nahi
      if (Math.abs(distance) < 6) return;

      isDragging.current = true;
      didDrag.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }

    applyOffset(startOffset.current - distance);
  };

  // DRAG STOP
  const handlePointerUp = () => {
    isPressed.current = false;
    isDragging.current = false;
  };

  // drag ke baad galti se click na ho
  const handleClickCapture = (e) => {
    if (didDrag.current) {
      e.preventDefault();
      e.stopPropagation();
      didDrag.current = false;
    }
  };

  return (
    <section className="w-full min-w-0 py-5">
      {/* SLIDER CSS */}
      <style>{`
        .today-special-slider {
          width: 100%;
          overflow: hidden;
          touch-action: pan-y;
          user-select: none;
          -webkit-user-select: none;
        }

        .today-special-track {
          display: flex;
          width: max-content;
          will-change: transform;
        }

        .today-special-group {
          display: flex;
          flex-shrink: 0;
          gap: 28px;
          padding-right: 28px;
        }

        .today-special-card {
          flex: 0 0 280px;
          min-width: 0;
        }

        @media (max-width: 640px) {
          .today-special-card {
            flex-basis: 85vw;
          }
        }
      `}</style>

      {/* SPECIAL BANNER */}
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

      {/* PRODUCTS HEADING */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-7">
        <div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800">
            Special For You
          </h3>

          <p className="text-gray-500 mt-2">Our most loved food items ❤️</p>
        </div>

        <span className="bg-orange-100 text-orange-600 px-5 py-2 rounded-full text-sm font-semibold w-fit">
          {specialProducts.length} Items
        </span>
      </div>

      {/* SPECIAL PRODUCTS */}
      {specialProducts.length > 0 ? (
        <div className="w-full min-w-0">
          <div
            ref={sliderRef}
            className="today-special-slider cursor-grab active:cursor-grabbing"
            onPointerEnter={handlePointerEnter}
            onPointerLeave={handlePointerLeave}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onClickCapture={handleClickCapture}
            onDragStart={(e) => e.preventDefault()}
          >
            <div ref={trackRef} className="today-special-track">
              {/* FIRST GROUP */}
              <div ref={groupRef} className="today-special-group">
                {specialProducts.map((product) => (
                  <div key={product._id} className="today-special-card">
                    <HeroProductCard product={product} />
                  </div>
                ))}
              </div>

              {/* DUPLICATE GROUP */}
              <div className="today-special-group" aria-hidden="true">
                {specialProducts.map((product, index) => (
                  <div
                    key={`${product._id}-duplicate-${index}`}
                    className="today-special-card"
                  >
                    <HeroProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* EMPTY STATE */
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
