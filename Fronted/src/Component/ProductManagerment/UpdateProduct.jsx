import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  X,
  Pencil,
  Save,
  UtensilsCrossed,
  IndianRupee,
  Clock,
  Image as ImageIcon,
  Tag,
  FileText,
  Loader2,
  Sparkles,
} from "lucide-react";
import { toast } from "react-hot-toast";

import { closeEditPopUp } from "../../Store/Product/ProductSlice";
import { updateProductThunk } from "../../Store/Product/ProductApi";

/* ============ ANIMATIONS ============ */
const styles = `
  @keyframes upOverlayIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes upModalIn {
    from { opacity: 0; transform: translateY(40px) scale(.94); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes upFieldIn {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes upFloat {
    0%,100% { transform: translateY(0) rotate(0deg); }
    50%     { transform: translateY(-6px) rotate(3deg); }
  }
  @keyframes upRing {
    0%   { transform: scale(1); opacity: .55; }
    100% { transform: scale(2); opacity: 0; }
  }
  @keyframes upGradient {
    0%,100% { background-position: 0% 50%; }
    50%     { background-position: 100% 50%; }
  }
  @keyframes upSweep {
    0%   { transform: translateX(-120%) skewX(-20deg); }
    100% { transform: translateX(300%) skewX(-20deg); }
  }
  @keyframes upPop {
    0%   { transform: scale(.7); opacity: 0; }
    70%  { transform: scale(1.06); opacity: 1; }
    100% { transform: scale(1); }
  }

  .up-overlay  { animation: upOverlayIn .3s ease-out both; }
  .up-modal    { animation: upModalIn .5s cubic-bezier(.2,.8,.2,1) both; }
  .up-field    { animation: upFieldIn .5s cubic-bezier(.2,.8,.2,1) both; }
  .up-float    { animation: upFloat 4s ease-in-out infinite; }
  .up-ring     { animation: upRing 2s ease-out infinite; }
  .up-pop      { animation: upPop .4s ease-out both; }
  .up-gradient { background-size: 200% 200%; animation: upGradient 6s ease infinite; }

  .up-shine::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 35%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.5), transparent);
    transform: translateX(-120%) skewX(-20deg);
  }
  .up-shine:hover:not(:disabled)::after { animation: upSweep .9s ease; }

  .up-scroll::-webkit-scrollbar { width: 6px; }
  .up-scroll::-webkit-scrollbar-thumb { background: #fed7aa; border-radius: 999px; }
`;

const CATEGORIES = [
  "Breakfast",
  "Meals",
  "Snacks",
  "Beverages",
  "Desserts",
  "Fast Food",
];

const inputBase =
  "w-full bg-white border border-gray-200 rounded-2xl text-sm text-gray-700 placeholder:text-gray-400 outline-none shadow-sm transition-all duration-300 hover:border-orange-300 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 focus:shadow-lg focus:shadow-orange-100";

const Label = ({ icon: Icon, children }) => (
  <label className="flex items-center gap-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">
    <Icon size={13} className="text-orange-500" />
    {children}
  </label>
);

export const UpdateProduct = () => {
  const dispatch = useDispatch();

  const { selectedProduct, products, loading } = useSelector(
    (state) => state.ProductReducer,
  );

  const product = products.find((item) => item._id === selectedProduct);

  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    price: "",
    image: "",
    category: "",
    preparationTime: "",
  });

  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        productName: product.productName || "",
        description: product.description || "",
        price: product.price || "",
        image: product.image || "",
        category: product.category || "",
        preparationTime: product.preparationTime || "",
      });
    }
  }, [product]);

  // Close on Escape key + lock background scroll
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && !loading) dispatch(closeEditPopUp());
    };
    window.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [dispatch, loading]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    if (name === "image") setImageError(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(
        updateProductThunk({
          id: selectedProduct,
          formData: formData,
        }),
      ).unwrap();

      toast.success("Product updated successfully!");

      dispatch(closeEditPopUp());
    } catch (error) {
      toast.error(error || "Product update failed");
    }
  };

  const handleClose = () => {
    if (!loading) dispatch(closeEditPopUp());
  };

  if (!product) {
    return null;
  }

  const showPreview = formData.image.trim() && !imageError;

  return (
    <div
      onClick={handleClose}
      className="up-overlay fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4"
    >
      <style>{styles}</style>

      <div
        onClick={(e) => e.stopPropagation()}
        className="up-modal relative w-full max-w-lg max-h-[92vh] flex flex-col bg-gradient-to-br from-orange-50 via-white to-amber-50 rounded-3xl shadow-2xl shadow-orange-300/40 border border-white overflow-hidden"
      >
        {/* TOP ACCENT LINE */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-400 via-red-500 to-rose-500 up-gradient z-10" />

        {/* DECORATIVE BLOBS */}
        <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-orange-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 w-56 h-56 rounded-full bg-amber-200/50 blur-3xl" />

        {/* ================= HEADER ================= */}
        <div className="relative flex justify-between items-center px-6 pt-7 pb-5 border-b border-orange-100 bg-white/60 backdrop-blur">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-orange-400 up-ring" />
              <div className="relative w-12 h-12 flex items-center justify-center bg-gradient-to-br from-orange-400 via-orange-500 to-red-500 rounded-2xl shadow-lg shadow-orange-300/60 up-float">
                <Pencil size={21} className="text-white" />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-black tracking-tight text-gray-800">
                Update{" "}
                <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  Product
                </span>
              </h2>

              <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-1">
                <Sparkles size={12} className="text-orange-500" />
                Edit your product details
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            type="button"
            title="Close"
            disabled={loading}
            className="group w-10 h-10 flex items-center justify-center rounded-2xl bg-white border border-gray-200 text-gray-500 shadow-sm hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:shadow-lg hover:shadow-orange-200 active:scale-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
          >
            <X
              size={18}
              className="group-hover:rotate-90 transition-transform duration-300"
            />
          </button>
        </div>

        {/* ================= FORM ================= */}
        <form
          onSubmit={handleSubmit}
          className="relative up-scroll overflow-y-auto px-6 py-6 space-y-5"
        >
          {/* PRODUCT NAME */}
          <div className="up-field" style={{ animationDelay: ".1s" }}>
            <Label icon={UtensilsCrossed}>Product Name</Label>
            <input
              type="text"
              name="productName"
              placeholder="e.g. Masala Dosa"
              value={formData.productName}
              onChange={handleChange}
              className={`${inputBase} px-4 py-3`}
              required
            />
          </div>

          {/* DESCRIPTION */}
          <div className="up-field" style={{ animationDelay: ".17s" }}>
            <Label icon={FileText}>Description</Label>
            <textarea
              name="description"
              placeholder="Describe your product..."
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className={`${inputBase} px-4 py-3 resize-none`}
              required
            />
          </div>

          {/* PRICE + PREP TIME */}
          <div
            className="up-field grid grid-cols-1 sm:grid-cols-2 gap-4"
            style={{ animationDelay: ".24s" }}
          >
            <div>
              <Label icon={IndianRupee}>Price</Label>
              <div className="relative group">
                <IndianRupee
                  size={15}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors"
                />
                <input
                  type="number"
                  name="price"
                  placeholder="0"
                  value={formData.price}
                  onChange={handleChange}
                  className={`${inputBase} pl-10 pr-4 py-3`}
                  min="0"
                  required
                />
              </div>
            </div>

            <div>
              <Label icon={Clock}>Prep Time (min)</Label>
              <div className="relative group">
                <Clock
                  size={15}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-orange-500 transition-colors"
                />
                <input
                  type="number"
                  name="preparationTime"
                  placeholder="10"
                  value={formData.preparationTime}
                  onChange={handleChange}
                  className={`${inputBase} pl-10 pr-4 py-3`}
                  min="1"
                  required
                />
              </div>
            </div>
          </div>

          {/* IMAGE URL + PREVIEW */}
          <div className="up-field" style={{ animationDelay: ".31s" }}>
            <Label icon={ImageIcon}>Image URL</Label>
            <input
              type="text"
              name="image"
              placeholder="https://example.com/product.jpg"
              value={formData.image}
              onChange={handleChange}
              className={`${inputBase} px-4 py-3`}
              required
            />

            {showPreview && (
              <div className="up-pop mt-3 flex items-center gap-3 p-3 bg-white border border-orange-100 rounded-2xl shadow-sm">
                <div className="w-16 h-16 rounded-xl overflow-hidden ring-1 ring-gray-200 bg-gray-50 shrink-0">
                  <img
                    src={formData.image}
                    alt="Preview"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-gray-700">
                    Image Preview
                  </p>
                  <p className="text-[11px] text-gray-400 truncate">
                    {formData.image}
                  </p>
                </div>
              </div>
            )}

            {imageError && (
              <p className="up-pop mt-2 text-[11px] font-semibold text-red-500">
                Unable to load this image. Please check the URL.
              </p>
            )}
          </div>

          {/* CATEGORY CHIPS */}
          <div className="up-field" style={{ animationDelay: ".38s" }}>
            <Label icon={Tag}>Category</Label>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = formData.category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFormData({ ...formData, category: cat })}
                    className={`px-4 py-2 rounded-full text-xs font-bold border transition-all duration-300 active:scale-95 ${
                      active
                        ? "bg-gradient-to-r from-orange-500 to-red-500 border-transparent text-white shadow-lg shadow-orange-200 -translate-y-0.5"
                        : "bg-white border-gray-200 text-gray-600 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Hidden input keeps the "required" validation working */}
            <input
              tabIndex={-1}
              aria-hidden="true"
              value={formData.category}
              onChange={() => {}}
              required
              className="opacity-0 h-0 w-full pointer-events-none"
            />
          </div>

          {/* BUTTONS */}
          <div
            className="up-field flex gap-3 pt-1"
            style={{ animationDelay: ".45s" }}
          >
            <button
              type="button"
              onClick={handleClose}
              disabled={loading}
              className="flex-1 py-3.5 px-4 rounded-2xl bg-white border border-gray-200 text-gray-700 text-sm font-bold shadow-sm hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="up-shine up-gradient relative overflow-hidden flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 text-white text-sm font-black shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-300 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <Save size={17} />
                  Update Product
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
