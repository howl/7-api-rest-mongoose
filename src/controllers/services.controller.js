const Servicio = require("../models/servicio.model");

const getServices = (req, res) => {
  res.status(405).json(
    {
      msg: "Unimplemented endpoint"
    }
  );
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
      resp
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
