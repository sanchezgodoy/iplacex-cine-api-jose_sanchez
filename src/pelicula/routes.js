import express from "express";
import * as controller from "./controller.js";

const router = express.Router();

// POST /
router.post("/", controller.handleInsertPeliculaRequest);

// GET /
router.get("/", controller.handleGetPeliculasRequest);

// GET /:id
router.get("/:id", controller.handleGetPeliculaByIdRequest);

// UPDATE /:id
router.put("/:id", controller.handleUpdatePeliculaByIdRequest);

// DELETE /:id
router.delete("/:id", controller.handleDeletePeliculaByIdRequest);

export default router;



