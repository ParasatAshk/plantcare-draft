import express from "express";
import path from "path";
import logger from "./middleware/logger.js";
import plantsRouter from "./routes/plants.routes.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(logger);
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, "../../client")));

app.use("/api/plants", plantsRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
