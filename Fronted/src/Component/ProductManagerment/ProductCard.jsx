
import React from "react";
import { useDispatch } from "react-redux";
import { Pencil, Trash2, Clock, Tag } from "lucide-react";

import {
    openEditPopUp,
    openDeletePopUp
} from "../../Store/Product/ProductSlice";

export const ProductCard = ({ product }) => {

    const dispatch = useDispatch();

    const {
        _id,
        productName,
        description,
        price,
        image,
        category,
        preparationTime
    } = product;

    return (
        <div className="card bg-base-100 shadow-lg border border-base-300 hover:shadow-xl transition-all duration-300 overflow-hidden">

            {/* Product Image */}
            <figure className="relative">
                <img
                    src={image}
                    alt={productName}
                    className="w-full h-48 object-cover"
                />

                <span className="absolute top-3 right-3 badge badge-primary">
                    {category}
                </span>
            </figure>

            {/* Product Details */}
            <div className="card-body p-4">

                <h2 className="text-lg font-bold">
                    {productName}
                </h2>

                <p className="text-sm text-gray-500 line-clamp-2">
                    {description}
                </p>

                <div className="flex justify-between items-center mt-2">

                    <span className="text-xl font-bold text-primary">
                        ₹{price}
                    </span>

                    <span className="flex items-center gap-1 text-sm text-gray-500">
                        <Clock size={15} />
                        {preparationTime} min
                    </span>

                </div>

                <div className="divider my-1"></div>

                {/* Edit and Delete Buttons */}
                <div className="flex gap-3">

                    <button
                        onClick={() => dispatch(openEditPopUp(_id))}
                        className="btn btn-outline btn-primary btn-sm flex-1"
                    >
                        <Pencil size={16} />
                        Edit
                    </button>

                    <button
                        onClick={() => dispatch(openDeletePopUp(_id))}
                        className="btn btn-outline btn-error btn-sm flex-1"
                    >
                        <Trash2 size={16} />
                        Delete
                    </button>

                </div>

            </div>

        </div>
    );
};
