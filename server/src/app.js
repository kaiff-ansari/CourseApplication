import express from "express";
import authRoutes from "./routes/auth.route.js";
import courseRoutes from "./routes/course.routes.js";
import purchaseRoutes from "./routes/purchase.routes.js";



const app = express();

app.use(express.json());

app.use('/api', authRoutes);
app.use("/api", purchaseRoutes);
app.use("/api/add", courseRoutes);


export default app;