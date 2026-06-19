const habitInput = document.getElementById("habitInput");
const addButton = document.getElementById("addButton");
const habitList = document.getElementById("habitList");
const emptyMessage = document.getElementById("emptyMessage");

let habits = [];

// localStorage에서 습관 목록 불러오기
function loadHabits() {
  const savedHabits = localStorage.getItem("habits");

  if (savedHabits) {
    habits = JSON.parse(savedHabits);
  }

  renderHabits();
}

// localStorage에 습관 목록 저장하기
function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

// 화면에 습관 목록 표시하기
function renderHabits() {
  habitList.innerHTML = "";

  if (habits.length === 0) {
    emptyMessage.style.display = "block";
    return;
  }

  emptyMessage.style.display = "none";

  habits.forEach((habit) => {
    const li = document.createElement("li");
    li.className = "habit-item";

    if (habit.done) {
      li.classList.add("done");
    }

    const nameSpan = document.createElement("span");
    nameSpan.className = "habit-name";
    nameSpan.textContent = habit.name;

    const checkButton = document.createElement("button");
    checkButton.className = "check-button";
    checkButton.textContent = habit.done ? "취소" : "완료";
    checkButton.addEventListener("click", () => toggleHabit(habit.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "삭제";
    deleteButton.addEventListener("click", () => deleteHabit(habit.id));

    li.appendChild(nameSpan);
    li.appendChild(checkButton);
    li.appendChild(deleteButton);

    habitList.appendChild(li);
  });
}

// 습관 추가하기
function addHabit() {
  const habitName = habitInput.value.trim();

  if (habitName === "") {
    alert("습관 이름을 입력해 주세요.");
    return;
  }

  const newHabit = {
    id: Date.now(),
    name: habitName,
    done: false
  };

  habits.push(newHabit);
  saveHabits();
  renderHabits();

  habitInput.value = "";
  habitInput.focus();
}

// 완료 상태 바꾸기
function toggleHabit(id) {
  habits = habits.map((habit) => {
    if (habit.id === id) {
      return {
        ...habit,
        done: !habit.done
      };
    }

    return habit;
  });

  saveHabits();
  renderHabits();
}

// 습관 삭제하기
function deleteHabit(id) {
  habits = habits.filter((habit) => habit.id !== id);
  saveHabits();
  renderHabits();
}

addButton.addEventListener("click", addHabit);

habitInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addHabit();
  }
});

loadHabits();
