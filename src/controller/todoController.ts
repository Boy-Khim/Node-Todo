import type { Request, Response } from "express";
import Product from "../model/todo.ts";

// CREATE
const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, price, des } = req.body;
    // console.log("FILE:", req.file); // 👈 Add this to inspect
    // console.log("BODY:", req.body);
    if (!req.file) {
      res.status(400).json({
        message: "Image is required",
      });
      return;
    }

    const product = await Product.create({
      name,
      price,
      des,
      image: req.file.path,
    });

    res.status(201).json({
      message: "Todo create successfully",
      product: {
        id: product._id,
        name: product.name,
        price: product.price,
        des: product.des,
        image: product.image,
      },
    });
  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error); // 👈 log to terminal
    res.status(500).json({
      message: "Create product failed",
      error: error instanceof Error ? error.message : error, // 👈 send message
    });
  }
};

// GET ALL
const getProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const products = await Product.find();

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Get products failed",
      error,
    });
  }
};

// GET ONE
const getProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404).json({
        message: "Product not found",
      });
      return;
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: "Get product failed",
      error,
    });
  }
};

// UPDATE
const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, price, des } = req.body;

    const updateData: any = {
      name,
      price,
      des,
    };

    if (req.file) {
      updateData.image = req.file.path;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: "Update product failed",
      error,
    });
  }
};

// DELETE
const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Product deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: "Delete product failed",
      error,
    });
  }
};
export { getProducts, getProduct, createProduct, updateProduct, deleteProduct };
