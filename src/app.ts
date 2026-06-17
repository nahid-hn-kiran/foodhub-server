import express, { Request, Response, type Application } from "express";
import cors from "cors";
import { categoryRouter } from "./modules/category/category.route";
import { menuItemRouter } from "./modules/menuItem/menuItem.route";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth/auth";

const app: Application = express();
app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(
  cors({
    origin: process.env.APP_URL || "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World");
});

app.use("/api/v1/category", categoryRouter);
app.use("/api/v1/menu-item", menuItemRouter);

export default app;
