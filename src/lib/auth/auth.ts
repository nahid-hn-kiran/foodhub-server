import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../prisma";

export enum Role {
  CUSTOMER = "CUSTOMER",
  PROVIDER = "PROVIDER",
  ADMIN = "ADMIN",
}

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: "CUSTOMER",
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        after: async (user, context) => {
          const body = context.body as any;

          if (user.role === Role.CUSTOMER) {
            await prisma.customer.create({
              data: {
                userId: user.id,
                phone: body.phone || null,
                address: body.address || null,
                profileImage: user.image || body.profileImage || null,
              },
            });
          } else if (user.role === Role.PROVIDER) {
            if (!body.businessName) {
              throw new Error(
                "A business name is required for registration as a Provider.",
              );
            }

            await prisma.provider.create({
              data: {
                userId: user.id,
                businessName: body.businessName,
                description: body.description || null,
                address: body.address || null,
                phone: body.phone || null,
                logo: body.logo || null,
              },
            });
          }
        },
      },
    },
  },
});
