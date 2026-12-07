import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./UserData.entitiy.ts";
import express from "express";
import route from "./service.ts";
import cors from "cors";
import { EnvConfig } from "./EnvConfig.ts";

const app = express();
app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  }),
);
app.use(express.json());

const AppDataSource = new DataSource({
  type: "postgres",
  host:  EnvConfig.DB_HOST!,
  port: +(EnvConfig.DB_PORT!),
  username: EnvConfig.DB_USER!,
  password: EnvConfig.DB_PASSWORD!,
  database: EnvConfig.DB_NAME!,
  synchronize: true,
  entities: [User],
});

AppDataSource.initialize()
  .then(() => {
    app.use("/api", route);
    app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Backend is healthy",
  });
});
    app.listen(8000, "0.0.0.0", () => {
      console.log("Server is running on port 8000");
    });
    console.log("Data Source has been initialized!");
  })
  .catch((err) => {
    console.error("Error during Data Source initialization:", err);
  });
