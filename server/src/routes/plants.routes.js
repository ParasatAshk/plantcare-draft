import express from "express";
import validateId from "../middleware/validateId.js";
import {
  getPlants,
  getPlant,
  createPlant,
  updatePlant,
  deletePlant
} from "../controllers/plants.controller.js";

const router = express.Router();

router.get("/", getPlants);
router.get("/:id", validateId, getPlant);
router.post("/", createPlant);
router.put("/:id", validateId, updatePlant);
router.delete("/:id", validateId, deletePlant);

export default router;
