import AddToCardModel from "../Model/AddToCardModel.js";
import ProductModel from "../../ProductManagement/Model/ProductModel.js";

// Common Function: Get Updated Cart
const getUpdatedCart = async (userId) => {
  const cart = await AddToCardModel.find({
    userId,
  }).populate("productId");

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return {
    cart,
    totalAmount,
  };
};

// Add To Cart
export const addToCart = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Product ID is required",
      });
    }

    const product = await ProductModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    if (product.isAvailable === false) {
      return res.status(400).json({
        success: false,
        message: "Product is currently unavailable",
      });
    }

    const existingProduct = await AddToCardModel.findOne({
      userId: req.id,
      productId,
    });

    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Product already exists in cart",
      });
    }

    await AddToCardModel.create({
      userId: req.id,
      productId,
      quantity: 1,
      price: product.price,
    });

    const updatedCart = await getUpdatedCart(req.id);

    return res.status(201).json({
      success: true,
      message: "Product added to cart successfully",
      ...updatedCart,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Cart Products
export const getCart = async (req, res) => {
  try {
    const updatedCart = await getUpdatedCart(req.id);

    return res.status(200).json({
      success: true,
      ...updatedCart,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Increase Cart Quantity
export const increaseCartQuantity = async (req, res) => {
  try {
    const cartItem = await AddToCardModel.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.id,
      },
      {
        $inc: { quantity: 1 },
      },
      {
        new: true,
      },
    );

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart product not found",
      });
    }

    const updatedCart = await getUpdatedCart(req.id);

    return res.status(200).json({
      success: true,
      message: "Quantity increased successfully",
      ...updatedCart,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Decrease Cart Quantity
export const decreaseCartQuantity = async (req, res) => {
  try {
    const cartItem = await AddToCardModel.findOne({
      _id: req.params.id,
      userId: req.id,
    });

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart product not found",
      });
    }

    let message = "Quantity decreased successfully";

    if (cartItem.quantity <= 1) {
      await AddToCardModel.findOneAndDelete({
        _id: req.params.id,
        userId: req.id,
      });

      message = "Product removed from cart";
    } else {
      cartItem.quantity -= 1;
      await cartItem.save();
    }

    const updatedCart = await getUpdatedCart(req.id);

    return res.status(200).json({
      success: true,
      message,
      ...updatedCart,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Remove Product From Cart
export const removeFromCart = async (req, res) => {
  try {
    const cartItem = await AddToCardModel.findOneAndDelete({
      _id: req.params.id,
      userId: req.id,
    });

    if (!cartItem) {
      return res.status(404).json({
        success: false,
        message: "Cart product not found",
      });
    }

    const updatedCart = await getUpdatedCart(req.id);

    return res.status(200).json({
      success: true,
      message: "Product removed from cart successfully",
      ...updatedCart,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Clear Cart
export const clearCart = async (req, res) => {
  try {
    await AddToCardModel.deleteMany({
      userId: req.id,
    });

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
      cart: [],
      totalAmount: 0,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
