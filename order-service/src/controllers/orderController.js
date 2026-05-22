const Order = require("../models/Order");
const axios = require("axios");

exports.createOrder = async (req, res) => {

  const { userId } = req.body;

  try {

    const userResponse = await axios.get(
      `http://user-service:3001/users/${userId}`
    );

    if (!userResponse.data) {
      return res.status(404).json({
        message: "Usuario no encontrado"
      });
    }

    const order = await Order.create(req.body);

    res.json(order);
  
  } catch (error) {
    
    console.log(error);
    
    res.status(500).json({
      message: "Error verificando usuario"
    });
  }
};

exports.getOrders = async (req, res) => {

  try {

    const orders = await Order.find();

    res.json(orders);

  } catch (error) {

    res.status(500).json({
      message: "Error obteniendo órdenes"
    });

  }
};

exports.getOrderById = async (req, res) => {

  try {

    const order = await Order.findById(
      req.params.id
    );

    if (!order) {
      return res.status(404).json({
        message: "Orden no encontrada"
      });
    }

    res.json(order);

  } catch (error) {

    res.status(500).json({
      message: "Error obteniendo orden"
    });

  }
};

exports.updateOrder = async (req, res) => {

  try {

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        message: "Orden no encontrada"
      });
    }

    res.json(order);

  } catch (error) {

    res.status(500).json({
      message: "Error actualizando orden"
    });

  }
};

exports.deleteOrder = async (req, res) => {

  try {

    const order = await Order.findByIdAndDelete(
      req.params.id
    );

    if (!order) {
      return res.status(404).json({
        message: "Orden no encontrada"
      });
    }

    res.json({
      message: "Orden eliminada"
    });

  } catch (error) {

    res.status(500).json({
      message: "Error eliminando orden"
    });

  }
};