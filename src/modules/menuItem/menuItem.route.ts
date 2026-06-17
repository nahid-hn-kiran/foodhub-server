import express, { Router } from "express";
import { menuItemController } from "./menuItem.controller";
import auth, { Role } from "../../middlewares/auth";

const router = express.Router();

router.post(
  "/",
  auth(Role.PROVIDER, Role.ADMIN),
  menuItemController.createMenuItem,
);
router.get("/", menuItemController.getallMenuItem);
router.get("/:id", menuItemController.getMenuItemById);
router.put("/:id", menuItemController.updateMenuItem);
router.delete("/:id", menuItemController.deleteMenuItem);

export const menuItemRouter: Router = router;
