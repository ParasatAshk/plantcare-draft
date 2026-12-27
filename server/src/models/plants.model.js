const plants = [
  { id: 1, name: "Monstera", location: "living room", waterEveryDays: 7, needsSun: true },
  { id: 2, name: "Basil", location: "kitchen", waterEveryDays: 2, needsSun: true },
  { id: 3, name: "Snake plant", location: "bedroom", waterEveryDays: 14, needsSun: false }
];

let nextId = 4;

export function findAll() {
  return plants;
}

export function findById(id) {
  return plants.find((plant) => plant.id === id);
}

export function create(data) {
  const plant = {
    id: nextId,
    name: data.name,
    location: data.location,
    waterEveryDays: data.waterEveryDays,
    needsSun: data.needsSun || false
  };

  nextId++;
  plants.push(plant);
  return plant;
}

export function update(id, data) {
  const plant = findById(id);

  if (!plant) {
    return undefined;
  }

  plant.name = data.name;
  plant.location = data.location;
  plant.waterEveryDays = data.waterEveryDays;
  plant.needsSun = data.needsSun || false;
  return plant;
}

export function remove(id) {
  const index = plants.findIndex((plant) => plant.id === id);

  if (index === -1) {
    return false;
  }

  plants.splice(index, 1);
  return true;
}
