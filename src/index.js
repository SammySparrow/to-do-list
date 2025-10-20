import "./styles.css";
import { Storage, Project, ToDo } from "./project";
import { writeProjectList, fillBody, formValidator } from "./dom";

const globalStorage = new Storage();

// Save globalStorage to localStorage on each update
// Printing methods are fillBody, which takes current project,
// and writeProjectList, which uses globalStorage.
//
// Update App function
// Takes project arg and storage arg?
// If it just goes off globalStorage, Storage.current may not be the desired target.
//
// Cases the current project might not be the desired target:
//
// 1) New project is made (is fine if new project is made and updated prior to update function fires)
//
// 2) current project is being switched
//
// So both functions will have to change Storage.current before they call update app function
//
// Update app function will:
// Access globalStorage
// writeProjectList(globalStorage.projects)
// fillBody(globalStorage.current)
// Save globalStorage to localStorage as string
//
// Initialisation function
//
// Initialises default project and fills body if key isn't found in localStorage
// If the key is found,
// Parses the JSON from localStorage, stores in a variable
// Iterate over the projects list
// Create new Project object
// Push to globalStorage with .newProject
// Now is set as the current project
// inside the same array index
// parse the to do array
// each to do item should hold title, description, due date and priority
// construct new ToDo with the corresponding arguments
// access the current project which is the current iteration of projects
// globalStorage.current.newItem(newToDo)
//
// IF key for localStorage does NOT exist:
//// Default initialisation is called
//// Construct default project and push to globalStorage
//// Populate body with current project
//
// ELSE:
//// Initialise variable to hold the parsed information from localStorage
//// iterate over project list
//// for i of this.projects:
////// new Project(i.title)
////// globalStorage.newProject(i)
////// for t of i.toDo:
//////// new ToDo(t.title, t.desc, t.due, t.prio)
//////// i.newItem(newToDo)
//
// Maybe separate logic for iterating and creating new objects from string
// New method held by Storage class for taking parsed JSON?
//
// Update app for printing the body, initialise app for starting up the code
// Handle logic for switching current project inside:
// "new-project"
// "project-name"
// "delete-project"
// Separate the logic for initialisation to reduce code within if statements
//
// 1) Create updateApp function
// 2) Create function for default initialisation
// 3) Rework event listeners relying on old currentProject variable
// 4) Test that localStorage object is being updated whenever updateApp is called
// 5) Create function for parsing old data and creating new objects from localStorage
// 6) Wrap them in IIFE if else statement, check save data exists

function defaultInit() {
  const defaultProject = new Project("New Project");
  globalStorage.newProject(defaultProject);
  updateApp();
}

function updateApp() {
  writeProjectList(globalStorage);
  fillBody(globalStorage.current);
  localStorage.setItem("save", JSON.stringify(globalStorage));
}

defaultInit();

console.log("Current Project:", globalStorage.current);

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

    // TO DO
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
      writeProjectList(globalStorage);
      fillBody(newProject);
      currentProject = newProject;
      break;

    // TO DO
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

    // TO DO
    case "project-name":
      const p = globalStorage.retrieveProject(
        tar.parentNode.getAttribute("data-id")
      );
      fillBody(p);
      currentProject = p;
      break;

    // TO DO
    case "edit-to-do":
      editFormDom.setAttribute(
        "data-id",
        tar.parentNode.getAttribute("data-id")
      );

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

    // TO DO
    case "submit-edit":
      event.preventDefault();
      const editForm = new FormData(editFormDom);
      currentProject
        .retrieveItem(tar.parentNode.parentNode.getAttribute("data-id"))
        .editItem(
          editForm.get("to-do-item-edit"),
          editForm.get("edit-description"),
          editForm.get("edit-date"),
          editForm.get("edit-prio")
        );
      document.querySelector("#change-to-do").close();
      fillBody(currentProject);
      break;

    // TO DO
    case "rename-project-icon":
      console.log("click");
      let newProjectName = prompt(
        "Enter a new project name",
        currentProject.title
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

      currentProject.renameProject(newProjectName);
      fillBody(currentProject);
      writeProjectList(globalStorage);
      break;

    // TO DO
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

    // TO DO
    case "delete-item":
      event.preventDefault();
      currentProject.removeItem(
        tar.parentNode.parentNode.getAttribute("data-id")
      );
      fillBody(currentProject);
      document.querySelector("#change-to-do").close();
      break;

    // TO DO
    case "expand-to-do":
      const proj = currentProject.retrieveItem(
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
