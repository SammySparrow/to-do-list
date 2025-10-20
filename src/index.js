import "./styles.css";
import { Storage, Project, ToDo } from "./project";
import { writeProjectList, fillBody, formValidator } from "./dom";

const globalStorage = new Storage();

function defaultInit() {
  const defaultProject = new Project("New Project");
  globalStorage.newProject(defaultProject);
  updateApp();
}

function saveDataInit() {
  const savedData = JSON.parse(localStorage.getItem("save"));

  for (let p of savedData.projects) {
    console.log(p);
    const newProject = new Project(p.title);
    globalStorage.newProject(newProject);

    if (Array.isArray(p.toDo) && p.toDo.length !== 0) {
      for (let t of p.toDo) {
        const newToDo = new ToDo(t.title, t.desc, t.due, t.prio);
        globalStorage.current.newItem(newToDo);
      }
    }
  }

  globalStorage.currentProject(globalStorage.projects[0]);
  updateApp();
}

function updateApp() {
  writeProjectList(globalStorage);
  fillBody(globalStorage.current);
  localStorage.setItem("save", JSON.stringify(globalStorage));
}

(function initialiseApp() {
  if (!localStorage.getItem("save")) {
    defaultInit();
  } else {
    saveDataInit();
  }
})();

document.addEventListener("click", (event) => {
  let tar = event.target;
  const newToDoButton = document.querySelector("#new-to-do");
  const toDoFormDom = document.querySelector("#to-do-form");
  const editFormDom = document.querySelector("#to-do-form-edit");

  switch (tar.id) {
    case "new-item":
      newToDoButton.showModal();
      break;

    case "cancel-item":
      newToDoButton.close();
      toDoFormDom.reset();
      break;

    case "new-project":
      let newProjectTitle = prompt("Please enter a project name");
      if (newProjectTitle === null || newProjectTitle === "") {
        newProjectTitle = "New Project";
      }
      while (newProjectTitle.length >= 30) {
        newProjectTitle = prompt(
          "Please enter a project name (Max characters 30)"
        );
      }
      const newProject = new Project(newProjectTitle);
      globalStorage.newProject(newProject);
      updateApp();
      break;

    case "submit-to-do":
      event.preventDefault();
      const formData = new FormData(toDoFormDom);

      formValidator(
        formData,
        "to-do",
        "date",
        document.querySelector("#to-do"),
        document.querySelector("#date")
      );

      const newToDo = new ToDo(
        formData.get("to-do"),
        formData.get("description"),
        formData.get("date"),
        formData.get("prio")
      );

      globalStorage.current.newItem(newToDo);
      updateApp();
      newToDoButton.close();
      toDoFormDom.reset();
      break;

    case "project-name":
      const p = globalStorage.retrieveProject(
        tar.parentNode.getAttribute("data-id")
      );
      globalStorage.currentProject(p);
      updateApp();
      break;

    case "edit-to-do":
      const id = tar.parentNode.getAttribute("data-id");
      const item = globalStorage.current.retrieveItem(id);
      editFormDom.setAttribute("data-id", id);

      document
        .querySelector("#to-do-item-edit")
        .setAttribute("value", item.title);
      document
        .querySelector("#edit-description")
        .setAttribute("value", item.desc);
      document.querySelector("#edit-date").setAttribute("value", item.due);

      if (item.prio === "Low") {
        document.querySelector("#low").setAttribute("checked", "");
      } else if (item.prio === "Medium") {
        document.querySelector("#med").setAttribute("checked", "");
      } else if (item.prio === "High") {
        document.querySelector("#high").setAttribute("checked", "");
      }

      editFormDom.reset();
      document.querySelector("#change-to-do").showModal();
      break;

    case "submit-edit":
      event.preventDefault();
      const editForm = new FormData(editFormDom);
      globalStorage.current
        .retrieveItem(tar.parentNode.parentNode.getAttribute("data-id"))
        .editItem(
          editForm.get("to-do-item-edit"),
          editForm.get("edit-description"),
          editForm.get("edit-date"),
          editForm.get("edit-prio")
        );
      document.querySelector("#change-to-do").close();
      updateApp();
      break;

    case "rename-project-icon":
      console.log("click");
      let newProjectName = prompt(
        "Enter a new project name",
        globalStorage.current.title
      );
      while (
        newProjectName === "" ||
        newProjectName === null ||
        newProjectName.length >= 30
      ) {
        newProjectName = prompt(
          "Please enter a valid name (Max characters 30)"
        );
      }

      globalStorage.current.renameProject(newProjectName);
      updateApp();
      break;

    case "delete-project":
      globalStorage.removeProject(tar.parentNode.getAttribute("data-id"));
      if (globalStorage.projects.length !== 0) {
        globalStorage.currentProject(globalStorage.projects[0]);
      } else {
        const newTemp = new Project("New Project");
        globalStorage.newProject(newTemp);
      }
      updateApp();
      break;

    case "delete-item":
      event.preventDefault();
      globalStorage.current.removeItem(
        tar.parentNode.parentNode.getAttribute("data-id")
      );
      updateApp();
      document.querySelector("#change-to-do").close();
      break;

    case "expand-to-do":
      const proj = globalStorage.current.retrieveItem(
        tar.parentNode.getAttribute("data-id")
      );

      if (tar.textContent === ">") {
        tar.textContent = "v";

        const wrapper = document.createElement("div");
        wrapper.setAttribute("class", "expanded-item");

        const desc = document.createElement("p");
        proj.desc === ""
          ? (desc.textContent = "No description")
          : (desc.textContent = proj.desc);

        wrapper.appendChild(desc);
        tar.parentNode.after(wrapper);
      } else {
        tar.textContent = ">";
        document
          .querySelector(".project-body")
          .removeChild(tar.parentNode.nextSibling);
      }
  }
});
