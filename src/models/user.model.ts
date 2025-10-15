// Importation de mongoose et des types nécessaires
import mongoose, { Schema, Document } from 'mongoose';
// Définition de l'interface utilisateur
export interface IUser extends Document {
  name: string;
  email: string;
}
// Définition du schéma utilisateur
const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true }
});

// Exportation du modèle utilisateur
export default mongoose.model<IUser>('User', UserSchema);

