import { Router } from "express";
import {
  createProduct,
  getProduct,
  getProducts,
  deleteProduct,
  updateProduct,
} from "../controller/todoController.ts";
import { upload } from "../config/storage.ts";

const todoRouter = Router();

todoRouter.get("/getProducts", getProducts);
todoRouter.get("/getProduct/:id", getProduct);
todoRouter.post("/createProduct", upload.single("image"), createProduct); // 👈 renamed to match Postman
todoRouter.put("/updateProduct/:id", upload.single("image"), updateProduct); // 👈 added upload
todoRouter.delete("/deleteProduct/:id", deleteProduct);

export default todoRouter;
