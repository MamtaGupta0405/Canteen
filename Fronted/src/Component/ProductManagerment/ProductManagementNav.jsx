import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus, ShoppingBag } from "lucide-react";

import { openCreatePopUp } from "../../Store/Product/ProductSlice";
import { Product } from "./Product";
import { CreateProduct } from "./CreateProduct";
import { DeleteProduct } from "./DeleteProduct";
import { UpdateProduct } from "./UpdateProduct";

export const ProductManagementNav = () => {

    const dispatch = useDispatch();
    const {isCreatePopUp,isEditPopUp,isDeletePopUp}=useSelector((state)=>state.ProductReducer)
    // console.log(isCreatePopUp);
    

    return (
        <div className="min-h-screen bg-base-200 p-5">

            {/* Navbar */}
            <div className="navbar bg-base-100 shadow-md rounded-xl px-5 mb-6">

                <div className="flex-1">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary text-white p-2 rounded-lg">
                            <ShoppingBag size={22} />
                        </div>

                        <div>
                            <h1 className="text-xl font-bold">
                                Product Management
                            </h1>
                            <p className="text-xs text-gray-500">
                                Manage your canteen products
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex-none">
                    <button
                        onClick={() => dispatch(openCreatePopUp())}
                        className="btn btn-primary btn-sm sm:btn-md gap-2"
                    >
                        <Plus size={18} />
                        Create Product
                    </button>
                </div>

            </div>

            {/* Product Section */}
            <div className="bg-base-100 rounded-xl shadow-md p-5">

                <h2 className="text-lg font-bold mb-4">
                    All Products
                </h2>
{isCreatePopUp &&<CreateProduct/>}
{isEditPopUp && <UpdateProduct/>}
{isDeletePopUp && <DeleteProduct/>}
                <Product />

            </div>

        </div>
    );
};