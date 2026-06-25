import { Router } from "express";
import {
obtenerUsuarios,
obtenerUsuario,
crearUsuario
} from "../controllers/users.controller.js";
import { gestionarConsulta } from "../controllers/users.controller.js";

const router = Router();

router.get("/consultas",gestionarConsulta);//duda de orden
router.get("/", obtenerUsuarios);
router.get("/:id", obtenerUsuario);
router.post("/", crearUsuario);


export default router;