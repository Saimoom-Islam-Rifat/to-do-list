const input = document.querySelector("#taskInput");
const button = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

button.addEventListener("click", () => {
  const li = document.createElement("li");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const text = document.createElement("span");
  text.textContent = input.value;

  li.appendChild(checkbox);
  li.appendChild(text);

  taskList.appendChild(li);

  input.value = "";
});
