
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Trash2, X, AlertTriangle } from "lucide-react";
import { toast } from "react-hot-toast";

import { closeDeletePopUp } from "../../Store/Product/ProductSlice";
import { deleteProductThunk } from "../../Store/Product/ProductApi";

export const DeleteProduct = () => {

    const dispatch = useDispatch();

    const { selectedProduct, loading } = useSelector(
        (state) => state.ProductReducer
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

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="bg-base-100 w-full max-w-sm rounded-2xl shadow-2xl p-6">

                {/* Close Button */}
                <div className="flex justify-end">
                    <button
                        onClick={() => dispatch(closeDeletePopUp())}
                        className="btn btn-ghost btn-sm btn-circle"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-4">
                    <div className="bg-error/10 text-error p-4 rounded-full">
                        <AlertTriangle size={35} />
                    </div>
                </div>

                {/* Content */}
                <div className="text-center">

                    <h2 className="text-xl font-bold">
                        Delete Product?
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                        Are you sure you want to delete this product?
                        This action cannot be undone.
                    </p>

                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-6">

                    <button
                        onClick={() => dispatch(closeDeletePopUp())}
                        className="btn btn-outline flex-1"
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleDelete}
                        disabled={loading || !selectedProduct}
                        className="btn btn-error text-white flex-1"
                    >
                        {loading ? (
                            <span className="loading loading-spinner"></span>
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
    );
};
