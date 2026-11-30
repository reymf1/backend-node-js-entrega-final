import express from "express";
import cors from "cors";
import productosRouter from "./src/routes/productos.router.js";
import authRouter from "./src/routes/auth.router.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API - Entrega Final");
});

app.use("/api/productos", productosRouter);
app.use("/api/user", authRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
