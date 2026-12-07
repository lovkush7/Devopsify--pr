import { Router } from "express";
import { User } from "./UserData.entitiy.ts";

const route: Router = Router();

route.post("/user", async (req, res) => {
  const { name } = req.body;

  try {
    const user = await User.create({ name }).save();
    res.status(201).json(user);
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

route.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

export default route;
