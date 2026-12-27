import { findAll, findById, create, update, remove } from "../models/plants.model.js";

function validatePlant(body) {
  if (!body) {
    return "Request body is required";
  }

  if (typeof body.name !== "string" || body.name.trim() === "") {
    return "name is required and must be a string";
  }

  if (typeof body.location !== "string" || body.location.trim() === "") {
    return "location is required and must be a string";
  }

  if (
    typeof body.waterEveryDays !== "number" ||
    !Number.isInteger(body.waterEveryDays) ||
    body.waterEveryDays <= 0
  ) {
    return "waterEveryDays must be a positive whole number";
  }

  if (body.needsSun !== undefined && typeof body.needsSun !== "boolean") {
    return "needsSun must be true or false";
  }

  return null;
}

export function getPlants(req, res) {
  let plants = findAll();

  if (req.query.location) {
    const location = String(req.query.location).toLowerCase();
    plants = plants.filter((plant) => plant.location.toLowerCase() === location);
  }

  if (req.query.limit) {
    const limit = Number(req.query.limit);

    if (!Number.isInteger(limit) || limit < 0) {
      return res.status(400).json({ message: "limit must be a whole number" });
    }

    plants = plants.slice(0, limit);
  }

  return res.status(200).json(plants);
}

export function getPlant(req, res) {
  const plant = findById(req.id);

  if (!plant) {
    return res.status(404).json({ message: "Plant not found" });
  }

  return res.status(200).json(plant);
}

export function createPlant(req, res) {
  const error = validatePlant(req.body);

  if (error) {
    return res.status(400).json({ message: error });
  }

  const plant = create(req.body);
  return res.status(201).json(plant);
}

export function updatePlant(req, res) {
  const error = validatePlant(req.body);

  if (error) {
    return res.status(400).json({ message: error });
  }

  const plant = update(req.id, req.body);

  if (!plant) {
    return res.status(404).json({ message: "Plant not found" });
  }

  return res.status(200).json(plant);
}

export function deletePlant(req, res) {
  const removed = remove(req.id);

  if (!removed) {
    return res.status(404).json({ message: "Plant not found" });
  }

  return res.status(204).end();
}
