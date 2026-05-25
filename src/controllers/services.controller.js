const Servicio = require("../models/servicio.model");

const getServices = async (req, res) => {
  try {
    const resp = await Servicio.find();

    res.status(200).json({
      ok: true,
      msg: 'Getting services',
      data: resp
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      ok: false,
      msg: 'Error getting services',
    });
  }
};

const getServiceById = (req, res) => {
  res.status(405).json(
    {
      msg: "Unimplemented endpoint"
    }
  );
};

const addService = async (req, res) => {
  try {
    const servicioInstanciado = new Servicio(req.body);

    const resp = await servicioInstanciado.save();

    res.status(201).json({
      ok: true,
      msg: 'Service created',
      data: servicioInstanciado
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      ok: false,
      msg: 'Error creating the service',
    });
  }
};

const updateServiceById = (req, res) => {
  res.status(405).json(
    {
      msg: "Unimplemented endpoint"
    }
  );
};

const deleteServiceById = (req, res) => {
  res.status(405).json(
    {
      msg: "Unimplemented endpoint"
    }
  );
};

module.exports = {
  getServices,
  getServiceById,
  addService,
  updateServiceById,
  deleteServiceById
};
