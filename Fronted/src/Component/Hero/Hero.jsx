
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";

import { HeroProduct } from "./HeroProduct";
import { getAllProductsThunk } from "../../Store/Product/ProductApi";

export const Hero = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(getAllProductsThunk());
    }, [dispatch]);

    return (
        <div className="bg-orange-50 min-h-screen p-4 md:p-6">

            <HeroProduct />

        </div>
    );
};
