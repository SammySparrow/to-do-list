import "./styles.css";
import { Storage, Project, ToDo } from "./project";
import { writeProjectList, fillBody } from "./dom";

const globalStorage = new Storage();
const defaultProject = new Project("New Project");
globalStorage.newProject(defaultProject);
let currentProject = defaultProject;
writeProjectList(globalStorage);
fillBody(defaultProject);

document.addEventListener("click", (event) => {
  switch (event.target.id) {
    case "new-item":
      document.querySelector("#new-to-do").showModal();
      break;

    case "new-project":
      let newProjectTitle = prompt("Please enter a project name");
      if (newProjectTitle === null || newProjectTitle === "") {
        newProjectTitle = "New Project";
      }
      const newProject = new Project(newProjectTitle);
      globalStorage.newProject(newProject);
      writeProjectList(globalStorage);
      currentProject = newProject;
      break;

    case "submit-to-do":
      event.preventDefault();
      const form = document.querySelector("#to-do-form");
      const formData = new FormData(form);
      const newToDo = new ToDo(
        formData.get("to-do"),
        formData.get("description"),
        formData.get("date"),
        formData.get("prio")
      );
      console.log(newToDo);
      const currentID = document
        .querySelector("#new-item")
        .getAttribute("data-id");
      for (let proj of globalStorage.projects) {
        if (currentID === proj.id) {
          proj.newItem(newToDo);
          console.log(proj.toDo);
          console.log(globalStorage.projects);
          fillBody(proj);
        }
      }
      document.querySelector("#new-to-do").close();
  }
});
