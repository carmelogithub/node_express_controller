import express from "express";

import usersRoutes from "./routes/users.routes.js";

const app = express();
app.use(express.json());
app.use("/api", usersRoutes);
const PORT = 5000;
app.listen(PORT, () => {
console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});