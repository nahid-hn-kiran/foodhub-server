import { MenuItem } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createMenuItem = async (
  userId: string,
  data: Omit<MenuItem, "id" | "createdAt" | "updatedAt">,
) => {
  const providerProfile = await prisma.provider.findUnique({
    where: { userId },
  });

  if (!providerProfile) {
    throw new Error(
      `No Provider profile found associated with User ID: ${userId}`,
    );
  }

  const result = await prisma.menuItem.create({
    data: {
      ...data,
      providerId: providerProfile.id,
    },
  });
  return result;
};

const getAllMenuItem = async (filters?: {
  providerId?: string;
  categoryId?: string;
  isAvailable?: boolean;
}) => {
  const result = await prisma.menuItem.findMany({
    orderBy: {
      where: {
        ...filters,
      },
      include: {
        category: true,
        provider: true,
      },
      createdAt: "desc",
    },
  });

  return result;
};

const getMenuItemById = async (id: string) => {
  const result = await prisma.menuItem.findUnique({
    where: {
      id,
    },
    include: {
      category: true,
      provider: true,
      reviews: true,
    },
  });

  return result;
};

const updateMenuItem = async (id: string, data: Partial<MenuItem>) => {
  const result = await prisma.menuItem.update({
    where: {
      id,
    },
    data: {
      ...data,
    },
    include: {
      category: true,
    },
  });
  return result;
};

const deelteMenuItem = async (id: string) => {
  const result = await prisma.menuItem.delete({
    where: {
      id,
    },
  });

  return result;
};

export const menuItemService = {
  createMenuItem,
  getAllMenuItem,
  getMenuItemById,
  updateMenuItem,
  deelteMenuItem,
};
