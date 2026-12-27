const API = "/api/plants";

const form = document.getElementById("plant-form");
const idInput = document.getElementById("plant-id");
const nameInput = document.getElementById("name");
const locationInput = document.getElementById("location");
const daysInput = document.getElementById("waterEveryDays");
const sunInput = document.getElementById("needsSun");
const formTitle = document.getElementById("form-title");
const saveBtn = document.getElementById("save-btn");
const cancelBtn = document.getElementById("cancel-btn");
const message = document.getElementById("message");
const list = document.getElementById("plant-list");
const filter = document.getElementById("filter");

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

async function readError(res) {
  try {
    const data = await res.json();
    return data.message || "Something went wrong";
  } catch {
    return "Something went wrong";
  }
}

async function loadPlants() {
  let url = API;
  if (filter.value.trim() !== "") {
    url += "?location=" + encodeURIComponent(filter.value.trim());
  }

  const res = await fetch(url);
  if (!res.ok) {
    showMessage(await readError(res), "error");
    return;
  }

  const plants = await res.json();
  list.innerHTML = "";

  if (plants.length === 0) {
    list.innerHTML = "<li>No plants yet.</li>";
    return;
  }

  for (const plant of plants) {
    const li = document.createElement("li");

    const info = document.createElement("div");
    const sun = plant.needsSun ? "needs sun" : "no sun needed";
    info.innerHTML =
      "<strong></strong><br><small></small>";
    info.querySelector("strong").textContent = plant.name;
    info.querySelector("small").textContent =
      plant.location + " · water every " + plant.waterEveryDays + " days · " + sun;

    const buttons = document.createElement("div");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "secondary";
    editBtn.onclick = () => startEdit(plant);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "danger";
    deleteBtn.onclick = () => deletePlant(plant.id);

    buttons.append(editBtn, " ", deleteBtn);
    li.append(info, buttons);
    list.append(li);
  }
}

function startEdit(plant) {
  idInput.value = plant.id;
  nameInput.value = plant.name;
  locationInput.value = plant.location;
  daysInput.value = plant.waterEveryDays;
  sunInput.checked = plant.needsSun;
  formTitle.textContent = "Edit plant #" + plant.id;
  saveBtn.textContent = "Save";
  cancelBtn.hidden = false;
}

function resetForm() {
  form.reset();
  idInput.value = "";
  formTitle.textContent = "Add a plant";
  saveBtn.textContent = "Add";
  cancelBtn.hidden = true;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const body = {
    name: nameInput.value,
    location: locationInput.value,
    waterEveryDays: daysInput.value === "" ? undefined : Number(daysInput.value),
    needsSun: sunInput.checked
  };

  const id = idInput.value;
  const url = id ? API + "/" + id : API;
  const method = id ? "PUT" : "POST";

  const res = await fetch(url, {
    method: method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    showMessage(res.status + ": " + (await readError(res)), "error");
    return;
  }

  showMessage(id ? "Plant updated" : "Plant added", "ok");
  resetForm();
  loadPlants();
});

cancelBtn.addEventListener("click", resetForm);

async function deletePlant(id) {
  const res = await fetch(API + "/" + id, { method: "DELETE" });

  if (!res.ok) {
    showMessage(res.status + ": " + (await readError(res)), "error");
    return;
  }

  showMessage("Plant deleted", "ok");
  loadPlants();
}

filter.addEventListener("input", loadPlants);

loadPlants();
