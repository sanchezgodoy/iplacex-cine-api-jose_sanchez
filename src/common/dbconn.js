import { MongoClient, ServerApiVersion } from "mongodb";

const uri = 'mongodb+srv://eva3_express:urG0zxW7u0Zd2tvW@cluster-express.uionarb.mongodb.net/cine-db?retryWrites=true&w=majority&appName=cluster-express'

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
    // Opciones adicionales para resolver problemas de conexión
    tls: true,
    tlsAllowInvalidCertificates: false,
    tlsAllowInvalidHostnames: false,
    connectTimeoutMS: 10000,
    socketTimeoutMS: 45000,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    family: 4 // Forzar IPv4
});

export default client; 