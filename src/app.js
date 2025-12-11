import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { connectDB } from "./config/db.js";
import reservasRoutes from "./routes/reservas.routes.js";

dotenv.config();
await connectDB();

const app = express();
// Variables de entorno para CORS
const USUARIOS_SERVICE_URL = process.env.USUARIOS_SERVICE_URL || "http://localhost:3000";
const MENU_SERVICE_URL = process.env.MENU_SERVICE_URL || "http://localhost:4000";
const PEDIDOS_SERVICE_URL = process.env.PEDIDOS_SERVICE_URL || "http://localhost:4001";
const PAGOS_SERVICE_URL = process.env.PAGOS_SERVICE_URL || "http://localhost:4002";
const NOTIFICACIONES_SERVICE_URL = process.env.NOTIFICACIONES_SERVICE_URL || "http://localhost:4003";
const RESERVAS_SERVICE_URL = process.env.RESERVAS_SERVICE_URL || "http://localhost:4004";
const FRONTEND_SERVICE_URL = process.env.FRONTEND_SERVICE_URL || "http://localhost:5000";

app.use(cors({
  origin: [
    USUARIOS_SERVICE_URL,
    MENU_SERVICE_URL,
    PEDIDOS_SERVICE_URL,
    PAGOS_SERVICE_URL,
    NOTIFICACIONES_SERVICE_URL,
    RESERVAS_SERVICE_URL,
    FRONTEND_SERVICE_URL, // frontend centralizado
  ],
  credentials: true,
}));
app.use(express.json());

// 🔹 Archivos estáticos removidos - Frontend ahora está centralizado
// El frontend se sirve desde el servidor centralizado en /frontend

// Rutas API
app.use("/api/reservas", reservasRoutes);

const PORT = process.env.PORT || 4004;
app.listen(PORT, () => console.log(`🍽️ Servicio reservas en puerto ${PORT}`));