const User = require("../models/User");

exports.createUser = async (req, res) => {
  try {

    const user = await User.create(req.body);

    res.json(user);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error creando usuario",
      error: error.message
    });

  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: "Error obteniendo usuarios"
    });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "Usuario no encontrado"
      });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: "Error obteniendo usuario"
    });
  }
};

exports.updateUser = async (req, res) => {
  try {

    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        message: "Usuario no encontrado"
      });
    }

    res.json(user);

  } catch (error) {

    res.status(500).json({
      message: "Error actualizando usuario"
    });

  }
};

exports.deleteUser = async (req, res) => {
  try {

    const user = await User.findByIdAndDelete(
      req.params.id
    );

    if (!user) {
      return res.status(404).json({
        message: "Usuario no encontrado"
      });
    }

    res.json({
      message: "Usuario eliminado"
    });

  } catch (error) {

    res.status(500).json({
      message: "Error eliminando usuario"
    });

  }
};