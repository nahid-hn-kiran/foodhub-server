import express, { Router } from "express";
import { categoryController } from "./category.controller";
import auth, { Role } from "../../middlewares/auth";

const router = express.Router();

router.post("/", auth(Role.ADMIN), categoryController.createCategory);
router.get("/", categoryController.getallCategories);
router.get("/:id", categoryController.getCategoryById);
router.put("/:id", auth(Role.ADMIN), categoryController.updateCategory);
router.delete("/:id", auth(Role.ADMIN), categoryController.deleteCategory);

export const categoryRouter: Router = router;
