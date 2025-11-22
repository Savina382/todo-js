// Uzimamo elemente iz HTML-a
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Kada kliknemo "Dodaj"
addBtn.addEventListener("click", addTask);

// Funkcija koja dodaje zadatak
function addTask() {
  const text = input.value.trim();

  if (text === "") return; // ako je prazno, ne radi ništa

  // Pravimo <li> element
  const li = document.createElement("li");
  li.textContent = text;

  // Klik na zadatak = označi kao urađeno
  li.addEventListener("click", () => {
    li.classList.toggle("done");
  });

  // Desni klik = obriši zadatak
  li.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    li.remove();
  });

  // Ubaci na listu
  taskList.appendChild(li);

  // Očisti input
  input.value = "";
}
