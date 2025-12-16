import ProductModel from "../models/Product.model.js";
export const createProductService = async ({
  name,
  price,
  category,
  description,
}) => {
  if (!name || !price || !category || !description) {
    throw new Error("All product fields are required");
  }

  const product = await ProductModel.create({
    name,
    price,
    category,
    description,
  });
  return product;
};

export const fetchProductService = async (page = 1, limit = 5) => {
  page = parseInt(page);
  limit = parseInt(limit);

  const skip = (page - 1) * limit;

  const products = await ProductModel.find().skip(skip).limit(limit);

  const totalProducts = await ProductModel.countDocuments();

  return {
    products,
    totalProducts,
    page,
    limit,
  };
};

export const updateProductService = async (
  id,
  { name, price, category, description }
) => {
  const updatedProduct = await ProductModel.findByIdAndUpdate(
    id,
    {
      name,
      price,
      category,
      description,
    },
    { new: true }
  );
  if (!updatedProduct) {
    throw new Error("Product not found");
  }
  return updatedProduct;
};
