import "./styles.css";
import { Storage, Project, ToDo } from "./project";
import { writeProjectList, fillBody, formValidator } from "./dom";

const globalStorage = new Storage();
const defaultProject = new Project("New Project");
globalStorage.newProject(defaultProject);
let currentProject = defaultProject;
writeProjectList(globalStorage);
fillBody(defaultProject);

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
      const newProject = new Project(newProjectTitle);
      globalStorage.newProject(newProject);
      writeProjectList(globalStorage);
      fillBody(newProject);
      currentProject = newProject;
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

      currentProject.newItem(newToDo);
      fillBody(currentProject);
      newToDoButton.close();
      toDoFormDom.reset();
      break;

    case "project-name":
      for (let index of globalStorage.projects) {
        if (index.id === tar.parentNode.getAttribute("data-id")) {
          fillBody(index);
          currentProject = index;
        }
      }
      break;

    case "edit-to-do":
      document
        .querySelector("#to-do-form-edit")
        .setAttribute("data-id", tar.parentNode.getAttribute("data-id"));

      for (let index of currentProject.toDo) {
        if (tar.parentNode.getAttribute("data-id") === index.id) {
          document
            .querySelector("#to-do-item-edit")
            .setAttribute("value", index.title);
          document
            .querySelector("#edit-description")
            .setAttribute("value", index.desc);
          document.querySelector("#edit-date").setAttribute("value", index.due);

          if (index.prio === "Low") {
            document.querySelector("#low").setAttribute("checked", "");
          } else if (index.prio === "Medium") {
            document.querySelector("#med").setAttribute("checked", "");
          } else if (index.prio === "High") {
            document.querySelector("#high").setAttribute("checked", "");
          }
        }
      }
      editFormDom.reset();
      document.querySelector("#change-to-do").showModal();
      break;

    case "submit-edit":
      event.preventDefault();
      const editForm = new FormData(editFormDom);
      currentProject
        .retrieveItem(tar.parentNode.getAttribute("data-id"))
        .editItem(
          editForm.get("to-do-item-edit"),
          editForm.get("edit-description"),
          editForm.get("edit-date"),
          editForm.get("edit-prio")
        );
      document.querySelector("#change-to-do").close();
      fillBody(currentProject);
      break;

    case "rename-project-icon":
      let newProjectName = prompt(
        "Enter a new project name",
        currentProject.title
      );
      while (newProjectName === "" || newProjectName === null) {
        newProjectName = prompt("Please enter a valid name");
      }

      currentProject.renameProject(newProjectName);
      fillBody(currentProject);
      writeProjectList(globalStorage);
      break;

    case "delete-project":
      globalStorage.removeProject(tar.parentNode.getAttribute("data-id"));
      if (globalStorage.projects.length !== 0) {
        fillBody(globalStorage.projects[0]);
        currentProject = globalStorage.projects[0];
      } else {
        const newTemp = new Project("New Project");
        globalStorage.newProject(newTemp);
        fillBody(newTemp);
        currentProject = newTemp;
      }
      writeProjectList(globalStorage);
      break;

    case "delete-item":
      event.preventDefault();
      currentProject.removeItem(tar.parentNode.getAttribute("data-id"));
      fillBody(currentProject);
      document.querySelector("#change-to-do").close();
      break;

    case "expand-to-do":
      const proj = currentProject.retrieveItem(
        tar.parentNode.getAttribute("data-id")
      );

      if (tar.textContent === ">") {
        tar.textContent = "v";

        const wrapper = document.createElement("div");
        wrapper.setAttribute("class", "expanded-item");

        const title = document.createElement("p");
        title.textContent = `To Do: ${proj.title}`;

        const desc = document.createElement("p");
        proj.desc === ""
          ? (desc.textContent = "No description")
          : (desc.textContent = `Description: ${proj.desc}`);

        const date = document.createElement("p");
        date.textContent = `Due by: ${proj.due}`;

        const prio = document.createElement("p");
        prio.textContent = `Priority: ${proj.prio}`;

        wrapper.append(title, desc, date, prio);
        tar.parentNode.after(wrapper);
      } else {
        tar.textContent = ">";
        const projBody = document.querySelector(".project-body");
        const oldExpand = document.querySelector(".expanded-item");
        projBody.removeChild(oldExpand);
      }
  }
});

// Refactors
//
// Identify what is logic related or DOM related in the event switch.
//
// Use classes to handle styles instead of if statements.
// Change repetitive ID assignations to data attributes or classes.
// Maybe create a function for creating elements?
// Create form conversion method/function?
// Handle the dropdown code inside the DOM module.
// Break it up into goals.
//
//
// 1) Create function to create element
//
