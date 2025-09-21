import { ObjectId } from "mongodb";
import client from '../common/dbconn.js'
import { pelicula } from './pelicula.js'

const peliculaCollection = client.db('cine-db').collection('peliculas')

// Helper function para verificar si MongoDB está conectado
async function isMongoConnected() {
    try {
        await client.db("admin").command({ ping: 1 });
        return true;
    } catch (error) {
        return false;
    }
}

// Controlador para insertar una película
async function handleInsertPeliculaRequest(req, res) {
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
		if (!data.nombre || !data.anioEstreno) {
			return res.status(400).send({ 
				error: 'Faltan datos requeridos', 
				required: ['nombre', 'anioEstreno'],
				received: data 
			});
		}
		
		// Crear objeto película usando el schema
		const nuevaPelicula = {
			nombre: data.nombre,
			genero: data.genero || [],
			anioEstreno: data.anioEstreno
		};
		
		console.log('💾 Insertando película:', nuevaPelicula);
		const resultado = await peliculaCollection.insertOne(nuevaPelicula);
		console.log('✅ Película insertada:', resultado.insertedId);
		return res.status(200).send(resultado);
		
	} catch (e) {
		console.error('❌ Error al insertar película:', e);
		return res.status(500).send({ error: e.message });
	}
}

// Controlador para obtener todas las películas
async function handleGetPeliculasRequest(req, res) {
	try {
		const peliculas = await peliculaCollection.find({}).toArray();
		return res.status(200).send(peliculas);
	} catch (e) {
		return res.status(500).send({ error: e.message });
	}
}

// Controlador para obtener una película por su _id
async function handleGetPeliculaByIdRequest(req, res) {
	const id = req.params.id;
	let oid;
	try {
		oid = ObjectId.createFromHexString(id);
	} catch (e) {
		return res.status(400).send({ error: 'ID inválido' });
	}
	try {
		const pelicula = await peliculaCollection.findOne({ _id: oid });
		if (!pelicula) {
			return res.status(404).send({ message: 'No se encontró la película' });
		}
		return res.status(200).send(pelicula);
	} catch (e) {
		return res.status(500).send({ error: e.message });
	}
}

// Controlador para actualizar una película por su _id
async function handleUpdatePeliculaByIdRequest(req, res) {
	const id = req.params.id;
	const updateData = req.body;
	let oid;
	try {
		oid = ObjectId.createFromHexString(id);
	} catch (e) {
		return res.status(400).send({ error: 'ID inválido' });
	}
	try {
		const resultado = await peliculaCollection.updateOne(
			{ _id: oid },
			{ $set: updateData }
		);
		if (resultado.matchedCount === 0) {
			return res.status(404).send({ message: 'No se encontró la película para actualizar' });
		}
		return res.status(200).send(resultado);
	} catch (e) {
		return res.status(500).send({ error: e.message });
	}
}

// Controlador para eliminar una película por su _id
async function handleDeletePeliculaByIdRequest(req, res) {
	const id = req.params.id;
	let oid;
	try {
		oid = ObjectId.createFromHexString(id);
	} catch (e) {
		return res.status(400).send({ error: 'ID inválido' });
	}
	try {
		const resultado = await peliculaCollection.deleteOne({ _id: oid });
		if (resultado.deletedCount === 0) {
			return res.status(404).send({ message: 'No se encontró la película para eliminar' });
		}
		return res.status(200).send({ message: 'Película eliminada correctamente' });
	} catch (e) {
		return res.status(500).send({ error: e.message });
	}
}

export {
	handleInsertPeliculaRequest,
	handleGetPeliculasRequest,
	handleGetPeliculaByIdRequest,
	handleUpdatePeliculaByIdRequest,
	handleDeletePeliculaByIdRequest
};