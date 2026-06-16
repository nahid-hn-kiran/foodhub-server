import type { Request, Response } from "express";
import { menuItemService } from "./menuItem.service";

const createMenuItem = async (req: Request, res: Response) => {
  try {
    const result = await menuItemService.createMenuItem(req.body);
    console.log(result);

    res.status(201).json({ success: true, data: result });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Failed to create Menu Item", error });
  }
};

const getallMenuItem = async (req: Request, res: Response) => {
  try {
    const result = await menuItemService.getAllMenuItem();
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to get MenuItem" });
  }
};

const getMenuItemById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await menuItemService.getMenuItemById(id as string);

    if (!result) {
      res.status(404).json({
        success: false,
        message: "MenuItem not found",
      });
      return;
    }

    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to get MenuItem" });
  }
};

const updateMenuItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await menuItemService.updateMenuItem(id as string, req.body);

    if (!result) {
      res.status(404).json({
        success: false,
        message: "MenuItem not found",
      });
      return;
    }

    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Failed to update MenuItem" });
  }
};

const deleteMenuItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await menuItemService.deelteMenuItem(id as string);

    if (!result) {
      res.status(404).json({
        success: false,
        message: "MenuItem not found",
      });
      return;
    }

    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, message: "Failed to delete MenuItem" });
  }
};

export const menuItemController = {
  createMenuItem,
  getallMenuItem,
  getMenuItemById,
  updateMenuItem,
  deleteMenuItem,
};
