const days = document.querySelectorAll(".day");

days.forEach((day) => {
  const input = day.querySelector("input");
  const button = day.querySelector("button");
  const list = day.querySelector("ul");
  const header = day.querySelector("h2");
button.addEventListener("click", () => {
  const value = input.value.trim();
    if (!value) return;
  const li = document.createElement("li");
  const text = document.createElement("span");
    text.textContent = value;
    text.addEventListener("click", () => {
      li.classList.toggle("checked");
    });

  const delBtn = document.createElement("span");
    delBtn.textContent = " => წაშლა ";
    delBtn.style.cursor = "pointer";
    delBtn.addEventListener("click", () => {
      li.remove();
    });

    li.appendChild(text);
    li.appendChild(delBtn);
    list.appendChild(li);
    input.value = "";
  });

  header.style.cursor = "pointer";
  header.addEventListener("click", () => {
    days.forEach((d) => {
      if (d !== day) d.classList.remove("open");
    });
    day.classList.toggle("open");
  });
});

