import express from "express";
import * as controller from "./controller.js";

const router = express.Router();

router.post('/', controller.handleInsertActorRequest)
router.get('/', controller.handleGetActoresRequest)
router.get('/:id', controller.handleGetActorByIdRequest)
router.get('/pelicula/:id', controller.handleGetActoresByPeliculaIdRequest)


export default router;