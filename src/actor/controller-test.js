// Controladores de prueba para actores (sin MongoDB)

async function handleInsertActorRequest(req, res) {
    const data = req.body;
    console.log('Datos recibidos para crear actor:', data);
    return res.status(200).send({ 
        message: 'Actor creado (simulado)', 
        data: data,
        id: 'test-id-123' 
    });
}

async function handleGetActoresRequest(req, res) {
    const actoresPrueba = [
        { _id: 'test1', nombre: 'Actor Test 1', edad: 30, estaRetirado: false },
        { _id: 'test2', nombre: 'Actor Test 2', edad: 45, estaRetirado: true }
    ];
    return res.status(200).send(actoresPrueba);
}

async function handleGetActorByIdRequest(req, res) {
    const id = req.params.id;
    const actorPrueba = { 
        _id: id, 
        nombre: `Actor Test ${id}`, 
        edad: 35, 
        estaRetirado: false 
    };
    return res.status(200).send(actorPrueba);
}

async function handleGetActoresByPeliculaIdRequest(req, res) {
    const peliculaId = req.params.id;
    const actoresPrueba = [
        { _id: 'test1', nombre: 'Actor 1', peliculaId: peliculaId },
        { _id: 'test2', nombre: 'Actor 2', peliculaId: peliculaId }
    ];
    return res.status(200).send(actoresPrueba);
}

export {
    handleInsertActorRequest,
    handleGetActoresRequest,
    handleGetActorByIdRequest,
    handleGetActoresByPeliculaIdRequest
};