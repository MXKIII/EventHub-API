import express from "express";
import swaggerUi from "swagger-ui-express";
import fs from "node:fs";
import path from "node:path";

import { jsonApiResponseMiddleware, errorHandlerMiddleware } from "./middlewares/index.js";
import { eventRoute } from "./routes/v2/eventRoutes.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(jsonApiResponseMiddleware);

const swaggerPath = path.resolve(process.cwd(), "docs", "swagger-output.json");
const swaggerDocument = JSON.parse(fs.readFileSync(swaggerPath, "utf-8"));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/api/events", eventRoute);


app.use(errorHandlerMiddleware);

app.listen(8100, () => {
  console.log("Server is running at http://localhost:8100");
});