// mode for website
{
  const mode = document.querySelector(".mode");
  let modeNew = localStorage.getItem("mode");
  if (modeNew === "dark") {
    document.body.classList.remove("activeWhiteMode");
    mode.innerHTML = `<i class="fa-solid fa-moon"></i> White`
  } else {
    document.body.classList.add("activeWhiteMode");
    mode.innerHTML = `<i class="fa-solid fa-circle"></i> Dark`
  }

  mode.addEventListener("click", () => {
    if (document.body.classList.contains("activeWhiteMode")) {
      localStorage.setItem("mode", "dark");
      document.body.classList.remove("activeWhiteMode");
      mode.innerHTML = `<i class="fa-solid fa-moon"></i> White`
    } else {
      localStorage.setItem("mode", "white");
      document.body.classList.add("activeWhiteMode");
      mode.innerHTML = `<i class="fa-solid fa-circle"></i> Dark`
    }
  });
}

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// notes
const addNote = document.querySelector(".add-note"),
  cardAdd = document.querySelector(".add"),
  input = document.querySelector("input"),
  textarea = document.querySelector("textarea"),
  button = document.querySelector(".btn"),
  popup = document.querySelector(".popup"),
  close = document.querySelector(".close-popup"),
  title = document.querySelector(".header h4");

let editIndex = null;
let notes = JSON.parse(localStorage.getItem("allnotes")) || [];

// setUp popup values
function setupPopupValues(inputValue, textareaValue, titleValue, buttonValue) {
  input.value = inputValue;
  textarea.value = textareaValue;
  title.innerHTML = titleValue;
  button.innerHTML = buttonValue;
}

// open popup
addNote.addEventListener("click", () => {
  popup.classList.add("activePopup");
  setupPopupValues("", "", "Add New Note", "Add");
});

// close popup
close.addEventListener("click", () => {
  popup.classList.remove("activePopup");
});

// add new note
button.addEventListener("click", () => {
  const titleInput = input.value.trim(),
    discription = textarea.value.trim();

  const date = new Date();
  const day = date.getDate();
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();

  if (titleInput && discription) {
    const noteInfo = {
      title: titleInput,
      discription: discription,
      date: `${day}-${month}-${year}`,
    };

    if (editIndex !== null) {
      notes[editIndex].title = noteInfo.title;
      notes[editIndex].discription = noteInfo.discription;
      notes[editIndex].date = noteInfo.date;
      editIndex = null;
    } else {
      notes.push(noteInfo);
    }

    localStorage.setItem("allnotes", JSON.stringify(notes));
    showNotesOnTheScreen();
    close.click();
  }
});

// show notes on the screen
function showNotesOnTheScreen() {
  document.querySelectorAll(".note").forEach((note) => note.remove());
  if (notes.length === 0) return;

  let allContent = "";
  notes.map((note, index) => {
    const content = `
    <div class="note card-style">
          <h3>${note.title}</h3>
          <p>${note.discription}</p>

          <div class="more">
            <div class="date">${note.date}</div>

            <div class="more-potions">
              <i class="fa-solid fa-ellipsis"></i>
              <div class="options">
                <div class="edit" onclick="updateNote(this,${index})">
                  <i class="fa-solid fa-pen-to-square"></i> Edit
                </div>
                <div class="delete" onclick="deleteNote(${index})">
                  <i class="fa-solid fa-trash"></i> Delete
                </div>
              </div>
            </div>
          </div>
        </div>
    `;

    allContent += content;
  });

  cardAdd.insertAdjacentHTML("afterend", allContent);
}

showNotesOnTheScreen();

// delete note

function deleteNote(index) {
  notes.splice(index, 1);
  localStorage.setItem("allnotes", JSON.stringify(notes));
  showNotesOnTheScreen();
}

function updateNote(item, index) {
  editIndex = index;
  addNote.click();
  let noteUpdated = item.closest(".note");
  console.log(noteUpdated);

  setupPopupValues(
    noteUpdated.querySelector("h3").innerHTML,
    noteUpdated.querySelector("p").innerHTML,

    "Update Note",
    "Update"
  );
}
