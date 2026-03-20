// 1. Textarea elementini tanlaymiz
const notes = document.querySelector("#notes");

// 2. Sahifa yuklanganda oldingi yozuvni yuklaymiz
notes.value = localStorage.getItem("notes") || "";

// 3. Foydalanuvchi yozgan paytda avtomatik saqlash
notes.addEventListener("input", () => {
  localStorage.setItem("notes", notes.value);
});
