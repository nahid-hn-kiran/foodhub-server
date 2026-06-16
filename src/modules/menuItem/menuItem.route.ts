import express, { Router } from "express";
import { menuItemController } from "./menuItem.controller";

const router = express.Router();

router.post("/", menuItemController.createMenuItem);
router.get("/", menuItemController.getallMenuItem);
router.get("/:id", menuItemController.getMenuItemById);
router.put("/:id", menuItemController.updateMenuItem);
router.delete("/:id", menuItemController.deleteMenuItem);

export const menuItemRouter: Router = router;
