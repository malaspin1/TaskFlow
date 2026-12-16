import express from "express";
import apiRoutes from "./routes/apiRoutes.js";
import testConnect from "./db/testConnection.js";

class AppController {
  constructor() {
    this.express = express();
    this.middlewares();
    this.routes();
    testConnect();
  }

  middlewares() {
    this.express.use(express.json());
  }

  routes() {
    this.express.use("/api", apiRoutes);
  }
}

export default new AppController().express;
