const { Schema, model } = require("mongoose");

const servicioSchema = new Schema({
  nombre: {
    type: String,
    required: true,
    maxLength: 20
  },
  descripcion: {
    type: String,
    enum: ["Asistencia", "Entretenimiento", "Autonomía", "Educación"],
    required: true,
    maxLength: 100
  },
  precio: {
    type: Number,
    required: true,
    min: 0,
    max: Infinity
  },
  fechaCreacion: {
    type: Date,
    default: Date.now()
  }
});

module.exports = model("servicios", servicioSchema);
