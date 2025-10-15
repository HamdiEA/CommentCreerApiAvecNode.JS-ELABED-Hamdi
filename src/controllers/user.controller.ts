// Importation des types Request et Response depuis Express
import { Request, Response } from 'express';

// Tableau en mémoire pour stocker les utilisateurs
interface User {
    id: number;
    name: string;
    email: string;
}

let users: User[] = [];
let nextId = 1; // identifiant incrémental simple

/**
 * Contrôleur pour la route GET /users
 * Renvoie la liste des utilisateurs
 */
export const getUsers = (req: Request, res: Response) => {
    res.json({ users });
};

/**
 * Contrôleur pour la route POST /users
 * Ajoute un nouvel utilisateur
 */
export const addUser = (req: Request, res: Response) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ message: "Nom et email requis" });
    }

    const newUser: User = { id: nextId++, name, email };
    users.push(newUser);

    console.log("🛠 Utilisateur ajouté :", newUser);

    res.status(201).json({
        message: `Utilisateur ${name} ajouté avec succès !`,
        user: newUser
    });
};

/**
 * Contrôleur pour la route GET /users/:id
 * Récupère un utilisateur spécifique
 */
export const getUserById = (req: Request, res: Response) => {
    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);
    if (!user) {
        return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.json(user);
};

/**
 * Contrôleur pour la route PUT /users/:id
 * Met à jour un utilisateur existant
 */
export const updateUser = (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;

    const user = users.find(u => u.id === id);
    if (!user) {
        return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    if (name) user.name = name;
    if (email) user.email = email;

    res.json({
        message: `Utilisateur ${id} mis à jour avec succès !`,
        user
    });
};

/**
 * Contrôleur pour la route DELETE /users/:id
 * Supprime un utilisateur
 */
export const deleteUser = (req: Request, res: Response) => {
    const id = parseInt(req.params.id);

    const index = users.findIndex(u => u.id === id);
    if (index === -1) {
        return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    const deletedUser = users.splice(index, 1)[0];

    res.json({
        message: `Utilisateur ${id} supprimé avec succès !`,
        user: deletedUser
    });
};
