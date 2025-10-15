// Importation de la fonction de connexion à la base de données
import { connectDB } from './config/db';

connectDB(); // connexion à MongoDB

// Importation des modules nécessaires 
import express, { Request, Response } from 'express'; 
import * as dotenv from 'dotenv'; // Permet de charger les variables d’environnement 
import userRoutes from './routes/user.routes'; // Importe les routes utilisateurs 
// Charge les variables d'environnement depuis le fichier .env 
dotenv.config(); 
 
// Création de l'application Express 
const app = express(); 
 
const PORT = process.env.PORT || 3000; 
 
app.use(express.json()); 
 
app.get('/', (req: Request, res: Response) => { 
    res.send('🚀 API Node.js avec TypeScript fonctionne !'); // Réponse envoyée au client 
}); 
 
app.use('/users', userRoutes); 
 
app.listen(PORT, () => { 
    console.log(`✅ Serveur démarré sur http://localhost:${PORT}`); 
}); 