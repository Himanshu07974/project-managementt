import {
  createProductService,
  fetchProductService,
  updateProductService,
} from "../services/product.service.js";

export const createProductController = async (req, res) => {
  try {
    const { name, price, category, description } = req.body;
    const product = await createProductService({
      name,
      price,
      category,
      description,
    });
    res.status(201).send({
      message: "Product Created",
      product,
    });
  } catch (error) {
    res.status(400).send({
      message: error.message,
    });
  }
};

export const fetchProductController = async (req, res) => {
  try {
    const { page, limit } = req.query;

    const data = await fetchProductService(page, limit);

    res.status(200).send({
      message: "Data fetched successfully",
      products: data.products,
      totalProducts: data.totalProducts,
      page: data.page,
      limit: data.limit,
    });
  } catch (error) {
    res.status(400).send({
      message: error.message,
    });
  }
};

export const updatedProductController = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, category, description } = req.body;
    const updatedProduct = await updateProductService(id, {
      name,
      price,
      category,
      description,
    });
    res.status(200).json({
      message: "Product Updated Successfully",
      updatedProduct,
    });
  } catch (error) {
    res.status(400).send({
      message: error.message,
    });
  }
};
