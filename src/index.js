import "./styles.css";
import { Storage, Project, ToDo } from "./project";
import { writeProjectList, fillBody } from "./dom";

const globalStorage = new Storage();
const defaultProject = new Project("New Project");
globalStorage.newProject(defaultProject);
let currentProject = defaultProject;
writeProjectList(globalStorage);
fillBody(defaultProject);
console.log(currentProject);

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
      fillBody(newProject);
      currentProject = newProject;
      console.log(currentProject);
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
      break;

    case "project-name":
      for (let index of globalStorage.projects) {
        if (index.id === event.target.parentNode.getAttribute("data-id")) {
          fillBody(index);
          currentProject = index;
        }
      }
      console.log(currentProject);
  }
});

// TO DO: ADD EVENTS FOR NAV PROJECTS TO FILL BODY WITH SELECTED PROJECT (1)
//
// Click project
// Get event.target parent node
// Get data-id attribute
// Iterate over globalStorage.projects list
// if data id === project id
// fillBody(current item)
//
// Should work easy enough?
// Also need to make it so fillBody is called on newly created projects.
//
// TO DO: ADD METHODS FOR REMAINING PROJECTS AND EDITING TO DO ITEMS (2)
//
// Each button should have a data-id attribute, or the parent node will.
// Also, need to add a pencil svg next to the title as a rename button but probably
// just a regular button or something lazy for now.
// Need to add a method to ToDo class to accept edited details.
//
// For projects:
// Rename button clicked.
// Prompt for new name.
// renameProject(prompt).
// fillBody(current project variable) <--- need to test this, find clean solution, or
// just make sure it works.
//
// TO DO: LINK DELETE BUTTONS TO REMOVE ITEM METHODS (3)
//
// When deleting to do items, remove from project to do list and use fillBody func again.
// For projects, when it's deleted, maybe just access globalStorage list and get first
// index item to fill body with, if there is one.
//
// TO DO: LINK "..." BUTTON TO SHOW MORE (4)
//
// For "..." button, maybe just create dialog element in HTML
// Click button
// Create elements based on item clicked
// Delete any previously created children
// Append new elements
// dialog.showModal()
//
// Need to figure out how to just bring up a form with everything already filled in.
// Duplicate the create item form and fill in the defaults with current to do item?
//
// Could actually include the description as an on hover block of text.
// Would be more accessible than having to click to view every time.
// Or maybe add a button to hover specifically? Click to expand?
// Clicking every time you want to see something and having to close it is painful.
// But having to hover the same spot to read a description can also be just as annoying
// in some scenarios.
// Work on this after everything else, but before the styling, or part of?
//
// TO DO: REFACTORS (5)
// currentProject variable may be more useful than initially thought, holds ID of the
// current project, and could probably be used in place of having to get a data-id
// attribute every single time with DOM manipulation functions.
// Think about how it can be used to reduce code.
// If it's tracked properly, could probably be used for everything inside of <main>,
// data-id would only have to be tracked inside of nav elements.
// For nav elements, if each project in a list corresponds to its array position,
// getting the node list and index position could work better, would eliminate the need
// for tracking the ID of each item.
// This might work for to do items as well since the to do array iterates and prints
// each item.
// Look for places a list is iterated over to match an ID, if it can be replaced with
// just referencing the currentProject variable, do that instead.
//
// Also think about how the event listener switch can be cleaned up.
// Need to think about responsibility, there's almost definitely responsibilities
// that the switch is handling that should probably be handled in their respective
// modules.
//
// New item into form data is a big one, could change that to a function, might also
// work in tandem with edit item button.
// Right now it handles the form on the DOM side, then uses Project methods, splitting
// it up might be the way, but the fact that it interacts with both modules might be
// an argument for why it's fine as is.
// Or just have the form handled in the DOM module and leave the called methods as is.
//
// TO DO: STYLE THE UI (6)
//
// get that gosh darn styling done at the end, grids and what not.
// 4 x n grid for to do items.
// More button styling.
// Title row is probably fine.
// Add some flourish last (if can be bothered).
