const form = document.querySelector("#form");
const ul = document.querySelector("#todo-list");
const template = document.querySelector("#template");
const clearBtn = document.querySelector("#clear-all");
const notes = document.querySelector("#notes");
let todoDatas = JSON.parse(localStorage.getItem("todos")) || [];
// 🔴 CLEAR ALL
clearBtn.addEventListener("click", () => {
  todoDatas = [];
  localStorage.setItem("todos", JSON.stringify(todoDatas));
  pushDatas();
});

// 🟢 ADD TODO
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let data = {
    id: Date.now(),
    text: form.formInput.value.trim(),
    completed: false,
  };

  if (!data.text) return;

  todoDatas.unshift(data);

  localStorage.setItem("todos", JSON.stringify(todoDatas));

  pushDatas();

  form.formInput.value = "";
});

// 🔁 RENDER
function pushDatas() {
  ul.innerHTML = "";

  if (todoDatas.length === 0) {
    // clear btn yashirinadi
    clearBtn.classList.add("hidden");

    ul.classList.remove("bg-emerald-200", "p-[30px]", "rounded-[8px]");
    ul.innerHTML = `
      <p class="text-center text-gray-400 mt-5">
        Hech qanday ma'lumot yo'q
      </p>
    `;
    return;
  } else {
    // clear btn ko‘rinadi
    clearBtn.classList.remove("hidden");
  }

  ul.classList.add("bg-emerald-200", "p-[30px]", "rounded-[8px]");

  todoDatas.forEach((todo) => {
    let listTemp = template.content.cloneNode(true);
    let p = listTemp.querySelector("p");
    let checkbox = listTemp.querySelector("input");
    let btn = listTemp.querySelector("button");

    p.textContent = todo.text;
    checkbox.checked = todo.completed;

    // completed style
    p.style.textDecoration = todo.completed ? "line-through" : "none";

    // checkbox change
    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;

      p.style.textDecoration = checkbox.checked ? "line-through" : "none";

      localStorage.setItem("todos", JSON.stringify(todoDatas));
    });

    // delete ONE
    btn.addEventListener("click", () => {
      todoDatas = todoDatas.filter((item) => item.id !== todo.id);

      localStorage.setItem("todos", JSON.stringify(todoDatas));

      pushDatas();
    });

    ul.appendChild(listTemp);
  });
}

// 🔁 INIT
pushDatas();
