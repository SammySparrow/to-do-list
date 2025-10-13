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
      fillBody(newProject);
      currentProject = newProject;
      break;

    case "submit-to-do":
      event.preventDefault();
      const form = document.querySelector("#to-do-form");
      const formData = new FormData(form);

      if (formData.get("to-do") === "" && formData.get("date") === "") {
        document.querySelector("#to-do").setAttribute("class", "invalid");
        document.querySelector("#date").setAttribute("class", "invalid");
        alert("Please enter a to do title and a date");
        break;
      } else if (formData.get("to-do") === "") {
        document.querySelector("#to-do").setAttribute("class", "invalid");
        alert("Please enter a to do title");
        break;
      } else if (formData.get("date") === "") {
        document.querySelector("#date").setAttribute("class", "invalid");
        alert("Please enter a date");
        break;
      } else {
        document.querySelector("#to-do").setAttribute("class", "");
        document.querySelector("#date").setAttribute("class", "");
      }

      const newToDo = new ToDo(
        formData.get("to-do"),
        formData.get("description"),
        formData.get("date"),
        formData.get("prio")
      );
      const currentID = document
        .querySelector("#new-item")
        .getAttribute("data-id");
      for (let proj of globalStorage.projects) {
        if (currentID === proj.id) {
          proj.newItem(newToDo);
          fillBody(proj);
        }
      }
      document.querySelector("#new-to-do").close();
      document.querySelector("#to-do-form").reset();
      break;

    case "project-name":
      for (let index of globalStorage.projects) {
        if (index.id === event.target.parentNode.getAttribute("data-id")) {
          fillBody(index);
          currentProject = index;
        }
      }
      break;

    case "edit-to-do":
      document
        .querySelector("#submit-edit")
        .setAttribute("data-id", event.target.getAttribute("data-id"));

      for (let index of currentProject.toDo) {
        if (event.target.getAttribute("data-id") === index.id) {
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
      document.querySelector("#change-to-do").showModal();
      break;

    case "submit-edit":
      event.preventDefault();
      const editForm = document.querySelector("#to-do-form-edit");
      const editFormData = new FormData(editForm);

      for (let index of currentProject.toDo) {
        if (event.target.getAttribute("data-id") === index.id) {
          index.editItem(
            editFormData.get("to-do-item-edit"),
            editFormData.get("edit-description"),
            editFormData.get("edit-date"),
            editFormData.get("edit-prio")
          );
        }
      }
      document.querySelector("#change-to-do").close();
      fillBody(currentProject);
      break;
  }
});

// Focus on getting a working version done, but event listener will have to be
// refactored, especially for form data construction and validation.
// Ideally one function per event listener call.
//
//
// TO DO: ADD METHODS FOR RENAMING PROJECTS AND EDITING TO DO ITEMS (2)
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
// Also, should research how to import SVG's via JS without inputting the path.
//
// For to do items
// It should be in the same position after editing, so...
// Create a new form? Might be too much HTML repetition, but probably the easiest method.
//
// Bring up the old form and fill in values? If that was the method, then:
// Would need to clear values after submitted.
// Would need to somehow re-purpose the submit button to use the edit item method
// instead of the default already set up in the event listener switch.
// Would need to get each form input section and setAttribute of value to each property.
//
// Just set up a new dialog form for now.
// Need to fetch data-id from somewhere.
// Maybe click on edit button, get submit edit button, setAttribute?
// Get new form data from edit form.
// Get current project?
// Maybe just use the currentProject variable, means we're not iterating over two arrays.
// Iterate over current project .toDo
// If button data-id = to do id
// item.editItem(form data)
// fillBody(current project)
// Seriously need to stay on top of testing that current project variable is working as
// intended. Prime suspect if anything breaks.
//
// Definitely needs to be cleaned up, 5 layers of nesting currently for prio in edit.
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
// Form for editing and creating to do items might benefit from dynamic creation.
// Would only need to add some sort of check which changes the id of the submit button
// and the default values for each input.
//
// Look at using toggleAttribute on nav items to highlight currently selected project.
//
// TO DO: STYLE THE UI (6)
//
// get that gosh darn styling done at the end, grids and what not.
// 4 x n grid for to do items.
// More button styling.
// Title row is probably fine.
// Add some flourish last (if can be bothered).
