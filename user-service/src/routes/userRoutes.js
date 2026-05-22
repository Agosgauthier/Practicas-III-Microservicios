const express = require("express");
const router = express.Router();
const controller = require("../controllers/userController");

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Crear usuario
 *     responses:
 *       200:
 *         description: Usuario creado
 */
router.post("/", controller.createUser);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Obtener usuarios
 *     responses:
 *       200:
 *         description: Lista de usuarios
 */
router.get("/", controller.getUsers);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Obtener usuario por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Usuario encontrado
 */
router.get("/:id", controller.getUserById);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Actualizar usuario
 *     responses:
 *       200:
 *         description: Usuario actualizado
 */
router.put("/:id", controller.updateUser);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Eliminar usuario
 *     responses:
 *       200:
 *         description: Usuario eliminado
 */
router.delete("/:id", controller.deleteUser);

module.exports = router;