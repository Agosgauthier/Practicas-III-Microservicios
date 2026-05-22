const express = require("express");
const router = express.Router();
const controller = require("../controllers/orderController");

/**
 * @swagger
 * /orders:
 *   post:
 *     summary: Crear orden
 *     responses:
 *       200:
 *         description: Orden creada
 */
router.post("/", controller.createOrder);

/**
 * @swagger
 * /orders:
 *   get:
 *     summary: Obtener órdenes
 *     responses:
 *       200:
 *         description: Lista de órdenes
 */
router.get("/", controller.getOrders);

/**
 * @swagger
 * /orders/{id}:
 *   get:
 *     summary: Obtener orden por ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Orden encontrada
 */
router.get("/:id", controller.getOrderById);

/**
 * @swagger
 * /orders/{id}:
 *   put:
 *     summary: Actualizar orden
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Orden actualizada
 */
router.put("/:id", controller.updateOrder);

/**
 * @swagger
 * /orders/{id}:
 *   delete:
 *     summary: Eliminar orden
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Orden eliminada
 */
router.delete("/:id", controller.deleteOrder);

module.exports = router;