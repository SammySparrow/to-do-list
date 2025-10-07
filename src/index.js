import "./styles.css";

class Storage {
  constructor() {
    this.projects = [];
  }
  newProject(project) {
    this.projects.push(project);
  }
  removeProject(index) {
    this.projects.splice(index, 1);
  }
}

class Project {
  constructor(title) {
    this.title = title;
    this.toDo = [];
    this.id = crypto.randomUUID();
  }
  newItem(item) {
    this.toDo.push(item);
  }
  removeItem(index) {
    this.toDo.splice(index, 1);
  }
}

class ToDo {
  constructor(title, desc, due, prio) {
    this.title = title;
    this.desc = desc;
    this.due = due;
    this.prio = prio;
    this.id = crypto.randomUUID();
  }
}

const testStorage = new Storage();

const testProjectOne = new Project("Test Project One");
const testItemOne = new ToDo("Milk", "descriptor", "date", "priority");
const testItemTwo = new ToDo("Apples", "descriptor", "date", "priority");
const testItemThree = new ToDo("Beef", "descriptor", "date", "priority");

const testProjectTwo = new Project("Test Project Two");
const testItemFour = new ToDo("Grapes", "descriptor", "date", "priority");
const testItemFive = new ToDo("Peaches", "descriptor", "date", "priority");
const testItemSix = new ToDo("Lemons", "descriptor", "date", "priority");

testStorage.newProject(testProjectOne);
testProjectOne.newItem(testItemOne);
testProjectOne.newItem(testItemTwo);
testProjectOne.newItem(testItemThree);

testStorage.newProject(testProjectTwo);
testProjectTwo.newItem(testItemFour);
testProjectTwo.newItem(testItemFive);
testProjectTwo.newItem(testItemSix);

console.log(testStorage.projects);
//
// Class to handle project storage
// Class to handle projects
// Class to handle to do items
// Function to take form data and turn it into a to do object
// Function to take text input and turn it into a project object

// DOM control to:
// List Projects
// List To Do's linked to said project
// Delete items
// Delete Projects

// Where are project objects stored and deleted?
// How are to do objects deleted?
// For both to do and project objects, probably assign ID's to add as a data attribute to the appended DOM item
// If delete button is pressed on To Do item:
// for each loop,
// get ID data-attribute of parent container,
// if ID data-attribute matches this.id,
// splice current index out

// How to determine which Project object is currently open?
// Store open projects ID in a check somewhere?
// Link ID in DOM object for project list
// For each project object

// Controller/Project Storage function/class?
// Would store Project in an array and be responsible for listing out each project
// Each project stores an array of to do's

// 3 JS files maybe
// One for DOM and one for project/to do control
// If not for shorter JS files, just to keep it clean
// Wire it all up in the main JS file with event listeners, take form data from there?

// Just focus on getting project/to do control working independently

// Storage class(function?) for storing each project
// Project class for constructing new project
// To Do class for creating new list items
// If project:
// Get project name
// new Project(project name)
// push to storage array
// If to do:
// Get current project(Figure it out when DOM comes into play)
// new ToDo(FormData)
// Push new ToDo into array held by project
