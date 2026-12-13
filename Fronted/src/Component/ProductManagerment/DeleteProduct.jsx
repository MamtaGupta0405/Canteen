import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Trash2, X, AlertTriangle, Loader2 } from "lucide-react";
import { toast } from "react-hot-toast";

import { closeDeletePopUp } from "../../Store/Product/ProductSlice";
import { deleteProductThunk } from "../../Store/Product/ProductApi";

/* ============ ANIMATIONS ============ */
const styles = `
  @keyframes dpOverlayIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes dpModalIn {
    from { opacity: 0; transform: translateY(36px) scale(.92); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes dpFieldIn {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes dpRing {
    0%   { transform: scale(1); opacity: .5; }
    100% { transform: scale(2.1); opacity: 0; }
  }
  @keyframes dpShake {
    0%,100% { transform: rotate(0deg); }
    15%     { transform: rotate(-10deg); }
    30%     { transform: rotate(9deg); }
    45%     { transform: rotate(-7deg); }
    60%     { transform: rotate(5deg); }
    75%     { transform: rotate(-3deg); }
  }
  @keyframes dpGradient {
    0%,100% { background-position: 0% 50%; }
    50%     { background-position: 100% 50%; }
  }
  @keyframes dpSweep {
    0%   { transform: translateX(-120%) skewX(-20deg); }
    100% { transform: translateX(300%) skewX(-20deg); }
  }

  .dp-overlay  { animation: dpOverlayIn .3s ease-out both; }
  .dp-modal    { animation: dpModalIn .5s cubic-bezier(.2,.8,.2,1) both; }
  .dp-field    { animation: dpFieldIn .5s cubic-bezier(.2,.8,.2,1) both; }
  .dp-ring     { animation: dpRing 2s ease-out infinite; }
  .dp-shake    { animation: dpShake 1.2s ease-in-out .5s both; }
  .dp-gradient { background-size: 200% 200%; animation: dpGradient 6s ease infinite; }

  .dp-shine::after {
    content: "";
    position: absolute; top: 0; left: 0;
    width: 35%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,.5), transparent);
    transform: translateX(-120%) skewX(-20deg);
  }
  .dp-shine:hover:not(:disabled)::after { animation: dpSweep .9s ease; }
`;

export const DeleteProduct = () => {
  const dispatch = useDispatch();

  const { selectedProduct, loading } = useSelector(
    (state) => state.ProductReducer,
  );

  const handleDelete = async () => {
    try {
      await dispatch(deleteProductThunk(selectedProduct)).unwrap();

      toast.success("Product deleted successfully!");

      dispatch(closeDeletePopUp());
    } catch (error) {
      toast.error(error || "Product deletion failed");
    }
  };

  // Close on Escape key + lock background scroll
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && !loading) dispatch(closeDeletePopUp());
    };
    window.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [dispatch, loading]);

  const handleClose = () => {
    if (!loading) dispatch(closeDeletePopUp());
  };

  return (
    <div
      onClick={handleClose}
      className="dp-overlay fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4"
    >
      <style>{styles}</style>

      <div
        onClick={(e) => e.stopPropagation()}
        className="dp-modal relative w-full max-w-sm bg-gradient-to-br from-red-50 via-white to-orange-50 rounded-3xl shadow-2xl shadow-red-300/40 border border-white overflow-hidden"
      >
        {/* TOP ACCENT LINE */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-orange-400 via-red-500 to-rose-600 dp-gradient" />

        {/* DECORATIVE BLOBS */}
        <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-red-200/50 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 w-48 h-48 rounded-full bg-orange-200/50 blur-3xl" />

        <div className="relative p-6 pt-5">
          {/* CLOSE BUTTON */}
          <div className="flex justify-end">
            <button
              onClick={handleClose}
              type="button"
              title="Close"
              disabled={loading}
              className="group w-9 h-9 flex items-center justify-center rounded-xl bg-white border border-gray-200 text-gray-500 shadow-sm hover:bg-red-500 hover:text-white hover:border-red-500 hover:shadow-lg hover:shadow-red-200 active:scale-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              <X
                size={18}
                className="group-hover:rotate-90 transition-transform duration-300"
              />
            </button>
          </div>

          {/* ICON */}
          <div
            className="dp-field flex justify-center mb-5 -mt-1"
            style={{ animationDelay: ".1s" }}
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-red-400 dp-ring" />
              <div
                className="absolute inset-0 rounded-full bg-red-400 dp-ring"
                style={{ animationDelay: "1s" }}
              />
              <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-red-400 via-red-500 to-rose-600 flex items-center justify-center shadow-xl shadow-red-300/60 ring-4 ring-white">
                <AlertTriangle size={36} className="text-white dp-shake" />
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div
            className="dp-field text-center"
            style={{ animationDelay: ".2s" }}
          >
            <h2 className="text-2xl font-black tracking-tight text-gray-800">
              Delete{" "}
              <span className="bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">
                Product?
              </span>
            </h2>

            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              Are you sure you want to delete this product? This action cannot
              be undone.
            </p>
          </div>

          {/* WARNING NOTE */}
          <div
            className="dp-field mt-5 flex items-start gap-2.5 p-3 rounded-2xl bg-red-50 border border-red-100"
            style={{ animationDelay: ".3s" }}
          >
            <AlertTriangle size={15} className="text-red-500 shrink-0 mt-0.5" />
            <p className="text-[11px] font-semibold text-red-600 leading-relaxed">
              This product will be permanently removed from your canteen menu.
            </p>
          </div>

          {/* BUTTONS */}
          <div
            className="dp-field flex gap-3 mt-6"
            style={{ animationDelay: ".4s" }}
          >
            <button
              onClick={handleClose}
              disabled={loading}
              type="button"
              className="flex-1 py-3.5 px-4 rounded-2xl bg-white border border-gray-200 text-gray-700 text-sm font-bold shadow-sm hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              Cancel
            </button>

            <button
              onClick={handleDelete}
              disabled={loading || !selectedProduct}
              type="button"
              className="dp-shine relative overflow-hidden flex-1 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-red-500 via-rose-500 to-red-600 dp-gradient text-white text-sm font-black flex items-center justify-center gap-2 shadow-lg shadow-red-200 hover:shadow-xl hover:shadow-red-300 hover:-translate-y-0.5 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 size={17} />
                  Delete
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
