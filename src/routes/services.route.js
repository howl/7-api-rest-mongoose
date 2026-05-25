const { Router } = require("express");

const { getServices, getServiceById, addService, updateServiceById, deleteServiceById } = require("../controllers/services.controller");

const router = Router();

router.get("/", getServices);
router.get("/:id", getServiceById);
router.post("/", addService);
router.put("/:id", updateServiceById);
router.delete("/:id", deleteServiceById);

module.exports = router;
