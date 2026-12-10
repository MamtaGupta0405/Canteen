
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, Pencil, Save } from "lucide-react";
import { toast } from "react-hot-toast";

import { closeEditPopUp } from "../../Store/Product/ProductSlice";
import { updateProductThunk } from "../../Store/Product/ProductApi";

export const UpdateProduct = () => {

    const dispatch = useDispatch();

    const { selectedProduct, products, loading } = useSelector(
        (state) => state.ProductReducer
    );

    const product = products.find((item) => item._id === selectedProduct);

    const [formData, setFormData] = useState({
        productName: "",
        description: "",
        price: "",
        image: "",
        category: "",
        preparationTime: ""
    });

    useEffect(() => {
        if (product) {
            setFormData({
                productName: product.productName || "",
                description: product.description || "",
                price: product.price || "",
                image: product.image || "",
                category: product.category || "",
                preparationTime: product.preparationTime || ""
            });
        }
    }, [product]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await dispatch(
                updateProductThunk({
                    id: selectedProduct,
                    formData: formData
                })
            ).unwrap();

            toast.success("Product updated successfully!");

            dispatch(closeEditPopUp());

        } catch (error) {
            toast.error(error || "Product update failed");
        }
    };

    if (!product) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

            <div className="bg-base-100 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">

                {/* Header */}
                <div className="flex justify-between items-center p-5 border-b">

                    <div className="flex items-center gap-3">

                        <div className="bg-primary/10 text-primary p-2 rounded-lg">
                            <Pencil size={22} />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold">
                                Update Product
                            </h2>

                            <p className="text-xs text-gray-500">
                                Edit your product details
                            </p>
                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={() => dispatch(closeEditPopUp())}
                        className="btn btn-ghost btn-sm btn-circle"
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-5 space-y-3">

                    <input
                        type="text"
                        name="productName"
                        placeholder="Product Name"
                        value={formData.productName}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={formData.description}
                        onChange={handleChange}
                        className="textarea textarea-bordered w-full"
                        required
                    />

                    <div className="grid grid-cols-2 gap-3">

                        <input
                            type="number"
                            name="price"
                            placeholder="Price"
                            value={formData.price}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            min="0"
                            required
                        />

                        <input
                            type="number"
                            name="preparationTime"
                            placeholder="Preparation Time (min)"
                            value={formData.preparationTime}
                            onChange={handleChange}
                            className="input input-bordered w-full"
                            min="1"
                            required
                        />

                    </div>

                    <input
                        type="text"
                        name="image"
                        placeholder="Image URL"
                        value={formData.image}
                        onChange={handleChange}
                        className="input input-bordered w-full"
                        required
                    />

                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="select select-bordered w-full"
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Breakfast">Breakfast</option>
                        <option value="Meals">Meals</option>
                        <option value="Snacks">Snacks</option>
                        <option value="Beverages">Beverages</option>
                        <option value="Desserts">Desserts</option>
                        <option value="Fast Food">Fast Food</option>
                    </select>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-3">

                        <button
                            type="button"
                            onClick={() => dispatch(closeEditPopUp())}
                            className="btn btn-outline flex-1"
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn btn-primary flex-1"
                        >
                            {loading ? (
                                <span className="loading loading-spinner"></span>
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
