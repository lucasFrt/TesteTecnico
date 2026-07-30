import express from "express";
import pessoasRoutes from "./routes/pessoas";

const app = express();

app.use(express.json());

// rotas
app.use("/pessoas", pessoasRoutes);

export default app;
