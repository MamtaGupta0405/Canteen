
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getAllProductsThunk } from "../../Store/Product/ProductApi";
import { ProductCard } from "./ProductCard";

export const Product = () => {

    const dispatch = useDispatch();

    const { products, loading } = useSelector(
        (state) => state.ProductReducer
    );

    useEffect(() => {
        dispatch(getAllProductsThunk());
    }, [dispatch]);

    if (loading) {
        return (
            <div className="flex justify-center p-10">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

            {products && products.length > 0 ? (
                products.map((product) => (
                    <ProductCard
                        key={product._id}
                        product={product}
                    />
                ))
            ) : (
                <p className="col-span-full text-center text-gray-500 py-10">
                    No Products Found
                </p>
            )}

        </div>
    );
};
