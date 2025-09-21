// Controladores de prueba para películas (sin MongoDB)

async function handleInsertPeliculaRequest(req, res) {
    const data = req.body;
    console.log('Datos recibidos para crear película:', data);
    return res.status(200).send({ 
        message: 'Película creada (simulado)', 
        data: data,
        id: 'test-pelicula-123' 
    });
}

async function handleGetPeliculasRequest(req, res) {
    const peliculasPrueba = [
        { _id: 'test1', nombre: 'Película Test 1', genero: ['Acción'], anioEstreno: 2023 },
        { _id: 'test2', nombre: 'Película Test 2', genero: ['Drama'], anioEstreno: 2024 }
    ];
    return res.status(200).send(peliculasPrueba);
}

async function handleGetPeliculaByIdRequest(req, res) {
    const id = req.params.id;
    const peliculaPrueba = { 
        _id: id, 
        nombre: `Película Test ${id}`, 
        genero: ['Test'], 
        anioEstreno: 2024 
    };
    return res.status(200).send(peliculaPrueba);
}

async function handleUpdatePeliculaByIdRequest(req, res) {
    const id = req.params.id;
    const updateData = req.body;
    console.log(`Actualizando película ${id} con:`, updateData);
    return res.status(200).send({ 
        message: 'Película actualizada (simulado)', 
        id: id,
        updates: updateData 
    });
}

async function handleDeletePeliculaByIdRequest(req, res) {
    const id = req.params.id;
    console.log(`Eliminando película ${id}`);
    return res.status(200).send({ 
        message: 'Película eliminada (simulado)', 
        id: id 
    });
}

export {
    handleInsertPeliculaRequest,
    handleGetPeliculasRequest,
    handleGetPeliculaByIdRequest,
    handleUpdatePeliculaByIdRequest,
    handleDeletePeliculaByIdRequest
};