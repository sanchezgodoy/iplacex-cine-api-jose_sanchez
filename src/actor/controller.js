import { ObjectId } from "mongodb";
import client from '../common/dbconn.js'
import { actor } from './actor.js'

const actorCollection = client.db('cine-db').collection('actores')

// Helper function para verificar si MongoDB está conectado
async function isMongoConnected() {
    try {
        await client.db("admin").command({ ping: 1 });
        return true;
    } catch (error) {
        return false;
    }
}

async function handleInsertActorRequest(req, res) {
    try {
        console.log('📥 Request body:', req.body);
        console.log('📥 Request headers:', req.headers['content-type']);
        
        const data = req.body;
        
        // Verificar si hay datos
        if (!data || typeof data !== 'object') {
            return res.status(400).send({ 
                error: 'No se recibieron datos válidos',
                received: data,
                tip: 'Asegúrate de enviar JSON con Content-Type: application/json'
            });
        }
        
        // Validar datos requeridos
        if (!data.nombre || !data.edad) {
            return res.status(400).send({ 
                error: 'Faltan datos requeridos', 
                required: ['nombre', 'edad'],
                received: data 
            });
        }
        
        const actor = {
            nombre: data.nombre,
            edad: data.edad,
            estaRetirado: data.estaRetirado || false,
            idPelicula: data.idPelicula || null
        };

        console.log('💾 Insertando actor:', actor);
        const result = await actorCollection.insertOne(actor);
        console.log('✅ Actor insertado:', result.insertedId);
        return res.status(200).send(result);
        
    } catch (e) {
        console.error('❌ Error al insertar actor:', e);
        return res.status(500).send({ error: e.message });
    }
}

// Controlador para obtener todos los actores de una película por el _id de la película
async function handleGetActoresByPeliculaIdRequest(req, res) {
    const peliculaId = req.params.id;
    let oid;
    try {
        oid = ObjectId.createFromHexString(peliculaId);
    } catch (e) {
        return res.status(400).send({ error: 'ID de película inválido' });
    }
    try {
        const actores = await actorCollection.find({ idPelicula: oid }).toArray();
        return res.status(200).send(actores);
    } catch (e) {
        return res.status(500).send({ error: e.message });
    }
}

    async function handleGetActoresRequest (req, res) {
        try {
            const actores = await actorCollection.find({}).toArray();
            return res.status(200).send(actores);
        } catch (e) {
            return res.status(500).send({ error: e.message });
        }
    }

    async function handleGetActorByIdRequest (req, res) {
        let id = req.params.id
        
        try {
            let oid = ObjectId.createFromHexString(id)

            await actorCollection.findOne({ _id: oid })
            .then((data) => {
                if (data === null) return res.status(404).send({ message: 'No se encontro el actor' })
                return res.status(200).send(data)
            })
            .catch((e) => { return res.status(500).send({ error: e.code }) })

        } catch (e) {
            return res.status(400).send({ error: 'El id proporcionado no es valido' })  
        }
    }

export {
    handleInsertActorRequest,
    handleGetActoresRequest,
    handleGetActorByIdRequest,
    handleGetActoresByPeliculaIdRequest
};