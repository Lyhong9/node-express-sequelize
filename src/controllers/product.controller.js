const Product = require("../models/product.model");

// GET ALL
// exports.getAllProducts = async (req, res, next) => {
//   try {
//     const products = await Product.findAll();
//     res.json(products);
//   } catch (error) {
//     next(error);
//   }
// };

exports.getAllProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 5, name } = req.query;

    const offset = (page - 1) * limit;

    const where = name
      ? { name: { [require("sequelize").Op.iLike]: `%${name}%` } }
      : {};

    const products = await Product.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json({
      total: products.count,
      page: parseInt(page),
      totalPages: Math.ceil(products.count / limit),
      data: products.rows,
    });
  } catch (err) {
    next(err);
  }
};

// GET BY ID
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

// CREATE
exports.createProduct = async (req, res, next) => {
  try {
    const { name, price, stock } = req.body;

    const newProduct = await Product.create({ name, price, stock });

    res.status(201).json(newProduct);
  } catch (error) {
    next(error);
  }
};

// UPDATE
exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.update(req.body);

    res.json(product);
  } catch (error) {
    next(error);
  }
};

// DELETE
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.destroy();

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    next(error);
  }
};