import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { X, Plus, UtensilsCrossed } from "lucide-react";
import { toast } from "react-hot-toast";

import { closeCreatePopUp } from "../../Store/Product/ProductSlice";
import { createProductThunk } from "../../Store/Product/ProductApi";

export const CreateProduct = () => {
  const dispatch = useDispatch();

  const { loading } = useSelector((state) => state.ProductReducer);

  const [formData, setFormData] = useState({
    productName: "",
    description: "",
    price: "",
    image: "",
    category: "",
    preparationTime: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await dispatch(createProductThunk(formData)).unwrap();

      toast.success("Product created successfully!");

      dispatch(closeCreatePopUp());
    } catch (error) {
      toast.error(error || "Product creation failed");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-base-100 w-full max-w-lg rounded-2xl shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 text-primary p-2 rounded-lg">
              <UtensilsCrossed size={23} />
            </div>

            <div>
              <h2 className="text-xl font-bold">Create Product</h2>
              <p className="text-xs text-gray-500">Add a new canteen product</p>
            </div>
          </div>

          <button
            onClick={() => dispatch(closeCreatePopUp())}
            className="btn btn-ghost btn-sm btn-circle"
            type="button"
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
            placeholder="Product Description"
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

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading ? (
              <span className="loading loading-spinner"></span>
            ) : (
              <>
                <Plus size={18} />
                Create Product
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
