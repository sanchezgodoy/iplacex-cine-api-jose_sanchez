import express from 'express';
import cors from 'cors'; 

import client from './src/common/dbconn.js';
import actorRoutes from './src/actor/routes.js';
import peliculaRoutes from './src/pelicula/routes.js';

const PORT = process.env.PORT || 3000;
const app = express(); 

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors());

// Middleware de logging para debugging
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    console.log('Headers:', req.headers['content-type']);
    console.log('Body:', req.body);
    next();
});

app.all('/', (req, res) => { return res.status(200).send('Bienvenido al Cine'); });

app.use('/api/actor', actorRoutes);
app.use('/api/pelicula', peliculaRoutes);

// Conectar a MongoDB primero, luego iniciar servidor
await client.connect()
    .then(() => {
        console.log('✅ Conectado exitosamente a MongoDB Atlas');
        console.log('📋 Base de datos: cine-db');
        
        app.listen(PORT, () => {
            console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
            console.log('📝 API lista con MongoDB funcionando');
            console.log('🔗 Rutas disponibles:');
            console.log(`  - GET  http://localhost:${PORT}/api/actor`);
            console.log(`  - POST http://localhost:${PORT}/api/actor`);
            console.log(`  - GET  http://localhost:${PORT}/api/pelicula`);
            console.log(`  - POST http://localhost:${PORT}/api/pelicula`);
        });
    })
    .catch((error) => {
        console.log('❌ Error al conectar a MongoDB:', error.message);
        console.log('🔄 Iniciando servidor sin base de datos...');
        
        app.listen(PORT, () => {
            console.log(`⚠️  Servidor corriendo en http://localhost:${PORT} (sin MongoDB)`);
        });
    });

