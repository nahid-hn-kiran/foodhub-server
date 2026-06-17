import { auth } from "../lib/auth/auth";
import { prisma } from "../lib/prisma";
import { Role } from "../middlewares/auth";

const seedAdmin = async () => {
  try {
    const adminEmail = "nahidhasankiran@gmail.com";

    const existingUser = await prisma.user.findUnique({
      where: { email: adminEmail },
    });

    if (existingUser) {
      console.log("Admin user already exists. Skipping seed.");
      return;
    }

    const adminUser = await auth.api.signUpEmail({
      body: {
        name: "Nahid Hasan",
        email: adminEmail,
        password: "Nahid123@A",
        role: Role.ADMIN,
      },
    });

    console.log("Admin seeded perfectly via Better Auth!", adminUser);
  } catch (error) {
    console.error("Error seeding admin user:", error);
  } finally {
    await prisma.$disconnect();
  }
};

seedAdmin();
